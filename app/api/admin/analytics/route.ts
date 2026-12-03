import { NextRequest, NextResponse } from "next/server";
import { adminNoStoreHeaders, requireAdminSession } from "@/lib/admin/http";
import { getAnalyticsData } from "@/lib/admin/dashboard-data";
import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";
import type { AnalyticsRange } from "@/types/analytics";

const ALLOWED_RANGES: AnalyticsRange[] = ["today", "7d", "30d", "all"];
const ALLOWED_PAGE_SIZES = [25, 50, 100];

function parsePositiveInt(raw: string | null, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("response" in auth) {
    return auth.response;
  }

  if (!hasSupabaseServerConfig()) {
    return NextResponse.json(
      { message: "Analytics storage requires Supabase configuration." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }

  const params = request.nextUrl.searchParams;
  const requestedRange = (params.get("range") || "30d") as AnalyticsRange;
  if (!ALLOWED_RANGES.includes(requestedRange)) {
    return NextResponse.json(
      { message: "Invalid analytics time range." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const requestedPageSize = parsePositiveInt(params.get("pageSize"), 25);
  const pageSize = ALLOWED_PAGE_SIZES.includes(requestedPageSize) ? requestedPageSize : 25;
  const requestedPage = parsePositiveInt(params.get("page"), 1);
  const search = params.get("search") || "";
  const pathFilter = params.get("path")?.trim() || null;

  try {
    const payload = await getAnalyticsData({
      range: requestedRange,
      pathFilter,
      search,
      page: requestedPage,
      pageSize,
    });

    if (!payload) {
      return NextResponse.json(
        { message: "Analytics storage requires Supabase configuration." },
        { status: 503, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(payload, { headers: adminNoStoreHeaders });
  } catch (err) {
    console.error(
      "[Admin analytics] Query failed:",
      err instanceof Error ? err.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Unable to load website analytics right now." },
      { status: 500, headers: adminNoStoreHeaders },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  if (!hasSupabaseServerConfig()) {
    return NextResponse.json(
      { message: "Analytics storage requires Supabase configuration." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }

  const retention = request.nextUrl.searchParams.get("olderThan") || "90d";
  if (!["30d", "90d", "all"].includes(retention)) {
    return NextResponse.json(
      { message: "Invalid cleanup window." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const supabase = getSupabaseAdminClient();
    let deleteQuery = supabase.from("page_visits").delete();

    if (retention === "all") {
      deleteQuery = deleteQuery.neq("id", "00000000-0000-0000-0000-000000000000");
    } else {
      const days = retention === "30d" ? 30 : 90;
      const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
      deleteQuery = deleteQuery.lt("created_at", cutoff);
    }

    const { data, error } = await deleteQuery.select("id");
    if (error) {
      console.error("[Admin analytics] Cleanup failed:", error.code ?? error.message);
      return NextResponse.json(
        { message: "Unable to clear visit logs right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(
      { deletedCount: data?.length ?? 0 },
      { headers: adminNoStoreHeaders },
    );
  } catch (err) {
    console.error(
      "[Admin analytics] Cleanup exception:",
      err instanceof Error ? err.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Unable to clear visit logs right now." },
      { status: 500, headers: adminNoStoreHeaders },
    );
  }
}
