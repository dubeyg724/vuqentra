import { NextRequest, NextResponse } from "next/server";
import {
  adminNoStoreHeaders,
  isValidUuid,
  requireAdminSession,
} from "@/lib/admin/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { InquiryStatus, SERVICE_OPTIONS } from "@/types/inquiry";

const ALLOWED_STATUSES: InquiryStatus[] = ["new", "contacted", "in_progress", "closed"];
const ALLOWED_PAGE_SIZES = [25, 50, 100];
const MAX_BULK_IDS = 100;
const INQUIRY_SELECT =
  "id, full_name, phone, email, service_type, budget, project_details, status, created_at, updated_at";

function parsePositiveInt(raw: string | null, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function buildSearchFilter(rawQuery: string): string | null {
  const trimmed = rawQuery.trim().slice(0, 100);
  if (!trimmed) return null;

  const refMatch = /^vq-([0-9a-f]{8})$/i.exec(trimmed);
  if (refMatch) {
    const hex = refMatch[1].toLowerCase();
    return `and(id.gte.${hex}-0000-0000-0000-000000000000,id.lte.${hex}-ffff-ffff-ffff-ffffffffffff)`;
  }

  // Strip PostgREST `.or()` structural characters and escape LIKE wildcards.
  const sanitized = trimmed
    .replace(/[,()]/g, " ")
    .replace(/[%_\\]/g, "\\$&")
    .trim();

  if (!sanitized) return null;

  const pattern = `%${sanitized}%`;
  return [
    `full_name.ilike.${pattern}`,
    `phone.ilike.${pattern}`,
    `email.ilike.${pattern}`,
    `service_type.ilike.${pattern}`,
    `project_details.ilike.${pattern}`,
  ].join(",");
}

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("response" in auth) {
    return auth.response;
  }

  const params = request.nextUrl.searchParams;
  const requestedStatus = params.get("status");
  if (
    requestedStatus &&
    requestedStatus !== "all" &&
    !ALLOWED_STATUSES.includes(requestedStatus as InquiryStatus)
  ) {
    return NextResponse.json(
      { message: "Invalid inquiry status filter." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const requestedService = params.get("service");
  if (
    requestedService &&
    requestedService !== "all" &&
    !(SERVICE_OPTIONS as readonly string[]).includes(requestedService)
  ) {
    return NextResponse.json(
      { message: "Invalid service filter." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const requestedPageSize = parsePositiveInt(params.get("pageSize"), 25);
  const pageSize = ALLOWED_PAGE_SIZES.includes(requestedPageSize) ? requestedPageSize : 25;
  const requestedPage = parsePositiveInt(params.get("page"), 1);
  const sortOrder = params.get("sort") === "oldest" ? "oldest" : "newest";
  const searchFilter = buildSearchFilter(params.get("q") ?? "");

  try {
    const supabase = getSupabaseAdminClient();

    // Fetch true per-status counts across the full table in parallel with paginated rows.
    const countPromises = ALLOWED_STATUSES.map(async (status) => {
      const { count, error } = await supabase
        .from("project_inquiries")
        .select("id", { count: "exact", head: true })
        .eq("status", status);
      if (error) throw error;
      return [status, count ?? 0] as const;
    });

    const buildFilteredQuery = () => {
      let query = supabase
        .from("project_inquiries")
        .select(INQUIRY_SELECT, { count: "exact" })
        .order("created_at", { ascending: sortOrder === "oldest" });

      if (requestedStatus && requestedStatus !== "all") {
        query = query.eq("status", requestedStatus);
      }
      if (requestedService && requestedService !== "all") {
        query = query.eq("service_type", requestedService);
      }
      if (searchFilter) {
        query = query.or(searchFilter);
      }
      return query;
    };

    const initialFrom = (requestedPage - 1) * pageSize;
    const initialTo = initialFrom + pageSize - 1;

    const [statusEntries, pageResult] = await Promise.all([
      Promise.all(countPromises),
      buildFilteredQuery().range(initialFrom, initialTo),
    ]);

    if (pageResult.error) {
      console.error("[Admin inquiries] Database query failed:", pageResult.error.code);
      return NextResponse.json(
        { message: "Unable to load inquiries right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    const total = pageResult.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(requestedPage, totalPages);

    let inquiries = pageResult.data ?? [];
    if (safePage !== requestedPage && total > 0) {
      const clampedFrom = (safePage - 1) * pageSize;
      const clampedTo = clampedFrom + pageSize - 1;
      const clampedResult = await buildFilteredQuery().range(clampedFrom, clampedTo);
      if (!clampedResult.error) {
        inquiries = clampedResult.data ?? [];
      }
    }

    const countsByStatus = Object.fromEntries(statusEntries) as Record<InquiryStatus, number>;
    const allCount =
      countsByStatus.new +
      countsByStatus.contacted +
      countsByStatus.in_progress +
      countsByStatus.closed;

    return NextResponse.json(
      {
        inquiries,
        pagination: {
          page: safePage,
          pageSize,
          total,
          totalPages,
        },
        counts: {
          all: allCount,
          ...countsByStatus,
        },
      },
      { headers: adminNoStoreHeaders },
    );
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}

function parseBulkIds(rawIds: unknown): string[] | null {
  if (!Array.isArray(rawIds) || rawIds.length === 0 || rawIds.length > MAX_BULK_IDS) {
    return null;
  }
  const uniqueIds = Array.from(new Set(rawIds));
  if (!uniqueIds.every((id): id is string => typeof id === "string" && isValidUuid(id))) {
    return null;
  }
  return uniqueIds;
}

export async function PATCH(request: NextRequest) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid bulk update payload." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const payload =
    body && typeof body === "object"
      ? (body as { ids?: unknown; status?: unknown })
      : {};

  const ids = parseBulkIds(payload.ids);
  if (!ids) {
    return NextResponse.json(
      { message: `Select between 1 and ${MAX_BULK_IDS} valid inquiries.` },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  if (
    typeof payload.status !== "string" ||
    !ALLOWED_STATUSES.includes(payload.status as InquiryStatus)
  ) {
    return NextResponse.json(
      { message: "Choose a valid inquiry status." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("project_inquiries")
      .update({ status: payload.status as InquiryStatus, updated_at: new Date().toISOString() })
      .in("id", ids)
      .select("id");

    if (error) {
      console.error("[Admin inquiries] Bulk update failed:", error.code);
      return NextResponse.json(
        { message: "Unable to update selected inquiries right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(
      { updatedCount: data?.length ?? 0 },
      { headers: adminNoStoreHeaders },
    );
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid bulk delete payload." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const payload = body && typeof body === "object" ? (body as { ids?: unknown }) : {};
  const ids = parseBulkIds(payload.ids);
  if (!ids) {
    return NextResponse.json(
      { message: `Select between 1 and ${MAX_BULK_IDS} valid inquiries.` },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("project_inquiries")
      .delete()
      .in("id", ids)
      .select("id");

    if (error) {
      console.error("[Admin inquiries] Bulk delete failed:", error.code);
      return NextResponse.json(
        { message: "Unable to delete selected inquiries right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(
      { deletedCount: data?.length ?? 0 },
      { headers: adminNoStoreHeaders },
    );
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}
