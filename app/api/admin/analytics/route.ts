import { NextRequest, NextResponse } from "next/server";
import { adminNoStoreHeaders, requireAdminSession } from "@/lib/admin/http";
import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";
import type {
  AdminAnalyticsResponse,
  AnalyticsRange,
  PageVisitRow,
  TopPageStat,
  TopVisitorIpStat,
} from "@/types/analytics";

const ALLOWED_RANGES: AnalyticsRange[] = ["today", "7d", "30d", "all"];
const ALLOWED_PAGE_SIZES = [25, 50, 100];
const VISIT_SELECT =
  "id, path, ip_address, country, region, city, referrer, user_agent, device_type, browser, created_at";

function parsePositiveInt(raw: string | null, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function getRangeCutoffIso(range: AnalyticsRange): string | null {
  const now = new Date();
  if (range === "today") {
    const startOfTodayUtc = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );
    return startOfTodayUtc.toISOString();
  }
  if (range === "7d") {
    return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  }
  if (range === "30d") {
    return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  }
  return null;
}

function buildSearchFilter(rawQuery: string): string | null {
  const trimmed = rawQuery.trim().slice(0, 100);
  if (!trimmed) return null;

  const sanitized = trimmed
    .replace(/[,()]/g, " ")
    .replace(/[%_\\]/g, "\\$&")
    .trim();

  if (!sanitized) return null;

  const pattern = `%${sanitized}%`;
  return [
    `ip_address.ilike.${pattern}`,
    `path.ilike.${pattern}`,
    `country.ilike.${pattern}`,
    `city.ilike.${pattern}`,
    `referrer.ilike.${pattern}`,
  ].join(",");
}

function isMissingTableError(error: { code?: string | null; message?: string | null }): boolean {
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    Boolean(error.message && error.message.includes("page_visits"))
  );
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
  const searchFilter = buildSearchFilter(params.get("search") || "");
  const pathFilter = params.get("path")?.trim() || null;

  const supabase = getSupabaseAdminClient();
  const rangeCutoff = getRangeCutoffIso(requestedRange);

  const now = new Date();
  const todayCutoff = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  ).toISOString();
  const sevenDaysCutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const thirtyDaysCutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  try {
    // Run summary counts + recent aggregation scan in parallel
    let aggQuery = supabase
      .from("page_visits")
      .select("path, ip_address, country, city, created_at")
      .order("created_at", { ascending: false })
      .limit(5000);

    if (rangeCutoff) {
      aggQuery = aggQuery.gte("created_at", rangeCutoff);
    }

    let listCountQuery = supabase
      .from("page_visits")
      .select("id", { count: "exact", head: true });

    if (rangeCutoff) {
      listCountQuery = listCountQuery.gte("created_at", rangeCutoff);
    }
    if (pathFilter && pathFilter !== "all") {
      listCountQuery = listCountQuery.eq("path", pathFilter);
    }
    if (searchFilter) {
      listCountQuery = listCountQuery.or(searchFilter);
    }

    const [totalRes, todayRes, sevenRes, thirtyRes, aggRes, filteredCountRes] =
      await Promise.all([
        supabase.from("page_visits").select("id", { count: "exact", head: true }),
        supabase
          .from("page_visits")
          .select("id", { count: "exact", head: true })
          .gte("created_at", todayCutoff),
        supabase
          .from("page_visits")
          .select("id", { count: "exact", head: true })
          .gte("created_at", sevenDaysCutoff),
        supabase
          .from("page_visits")
          .select("id", { count: "exact", head: true })
          .gte("created_at", thirtyDaysCutoff),
        aggQuery,
        listCountQuery,
      ]);

    const firstError =
      totalRes.error ||
      todayRes.error ||
      sevenRes.error ||
      thirtyRes.error ||
      aggRes.error ||
      filteredCountRes.error;

    if (firstError) {
      if (isMissingTableError(firstError)) {
        const emptyResponse: AdminAnalyticsResponse = {
          summary: {
            totalVisits: 0,
            uniqueVisitors: 0,
            todayVisits: 0,
            last7DaysVisits: 0,
            last30DaysVisits: 0,
          },
          topPages: [],
          topVisitors: [],
          visits: [],
          pagination: { page: 1, pageSize, total: 0, totalPages: 1 },
          migrationMissing: true,
        };
        return NextResponse.json(emptyResponse, { headers: adminNoStoreHeaders });
      }

      console.error("[Admin analytics] Query failed:", firstError.code ?? firstError.message);
      return NextResponse.json(
        { message: "Unable to load website analytics right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    const aggRows = aggRes.data ?? [];
    const uniqueIpSet = new Set<string>();
    const pageMap = new Map<string, { visits: number; ips: Set<string> }>();
    const ipMap = new Map<string, TopVisitorIpStat>();

    for (const row of aggRows) {
      uniqueIpSet.add(row.ip_address);

      const pageEntry = pageMap.get(row.path) ?? { visits: 0, ips: new Set<string>() };
      pageEntry.visits += 1;
      pageEntry.ips.add(row.ip_address);
      pageMap.set(row.path, pageEntry);

      const existingIp = ipMap.get(row.ip_address);
      if (existingIp) {
        existingIp.visits += 1;
        if (!existingIp.country && row.country) existingIp.country = row.country;
        if (!existingIp.city && row.city) existingIp.city = row.city;
      } else {
        ipMap.set(row.ip_address, {
          ip_address: row.ip_address,
          visits: 1,
          country: row.country,
          city: row.city,
          last_seen: row.created_at,
        });
      }
    }

    const topPages: TopPageStat[] = Array.from(pageMap.entries())
      .map(([path, entry]) => ({
        path,
        visits: entry.visits,
        uniqueVisitors: entry.ips.size,
      }))
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 12);

    const topVisitors: TopVisitorIpStat[] = Array.from(ipMap.values())
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 12);

    const totalFiltered = filteredCountRes.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
    const page = Math.min(requestedPage, totalPages);
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let rowsQuery = supabase
      .from("page_visits")
      .select(VISIT_SELECT)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (rangeCutoff) {
      rowsQuery = rowsQuery.gte("created_at", rangeCutoff);
    }
    if (pathFilter && pathFilter !== "all") {
      rowsQuery = rowsQuery.eq("path", pathFilter);
    }
    if (searchFilter) {
      rowsQuery = rowsQuery.or(searchFilter);
    }

    const rowsRes = await rowsQuery;
    if (rowsRes.error) {
      console.error("[Admin analytics] Rows query failed:", rowsRes.error.code ?? rowsRes.error.message);
      return NextResponse.json(
        { message: "Unable to load visit log rows right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    const payload: AdminAnalyticsResponse = {
      summary: {
        totalVisits: totalRes.count ?? 0,
        uniqueVisitors: uniqueIpSet.size,
        todayVisits: todayRes.count ?? 0,
        last7DaysVisits: sevenRes.count ?? 0,
        last30DaysVisits: thirtyRes.count ?? 0,
      },
      topPages,
      topVisitors,
      visits: (rowsRes.data ?? []) as PageVisitRow[],
      pagination: {
        page,
        pageSize,
        total: totalFiltered,
        totalPages,
      },
    };

    return NextResponse.json(payload, { headers: adminNoStoreHeaders });
  } catch (err) {
    console.error(
      "[Admin analytics] Unexpected server error:",
      err instanceof Error ? err.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Unable to query analytics storage." },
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
