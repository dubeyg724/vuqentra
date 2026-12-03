import "server-only";

import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";
import type {
  AdminAnalyticsResponse,
  AnalyticsRange,
  DailyVisitPoint,
  PageVisitRow,
  TopPageStat,
  TopVisitorIpStat,
} from "@/types/analytics";
import type { InquiryStatus, ProjectInquiryRow } from "@/types/inquiry";

export interface InquiryCounts {
  all: number;
  new: number;
  contacted: number;
  in_progress: number;
  closed: number;
}

export interface InitialInquiriesData {
  inquiries: ProjectInquiryRow[];
  counts: InquiryCounts;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

const ALLOWED_STATUSES: InquiryStatus[] = ["new", "contacted", "in_progress", "closed"];
const INQUIRY_SELECT =
  "id, full_name, phone, email, service_type, budget, project_details, status, created_at, updated_at";
const VISIT_SELECT =
  "id, path, ip_address, country, region, city, referrer, user_agent, device_type, browser, created_at";

export async function getInitialInquiriesData(): Promise<InitialInquiriesData | null> {
  if (!hasSupabaseServerConfig()) return null;

  try {
    const supabase = getSupabaseAdminClient();
    const pageSize = 25;

    const countPromises = ALLOWED_STATUSES.map(async (status) => {
      const { count, error } = await supabase
        .from("project_inquiries")
        .select("id", { count: "exact", head: true })
        .eq("status", status);
      if (error) throw error;
      return [status, count ?? 0] as const;
    });

    const [statusEntries, pageResult] = await Promise.all([
      Promise.all(countPromises),
      supabase
        .from("project_inquiries")
        .select(INQUIRY_SELECT, { count: "exact" })
        .order("created_at", { ascending: false })
        .range(0, pageSize - 1),
    ]);

    if (pageResult.error) return null;

    const countsByStatus = Object.fromEntries(statusEntries) as Record<InquiryStatus, number>;
    const allCount =
      countsByStatus.new +
      countsByStatus.contacted +
      countsByStatus.in_progress +
      countsByStatus.closed;
    const total = pageResult.count ?? 0;

    return {
      inquiries: (pageResult.data ?? []) as ProjectInquiryRow[],
      counts: {
        all: allCount,
        new: countsByStatus.new,
        contacted: countsByStatus.contacted,
        in_progress: countsByStatus.in_progress,
        closed: countsByStatus.closed,
      },
      pagination: {
        page: 1,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      },
    };
  } catch {
    return null;
  }
}

function getRangeCutoffIso(range: AnalyticsRange): string | null {
  const now = new Date();
  if (range === "today") {
    return new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    ).toISOString();
  }
  if (range === "7d") {
    return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  }
  if (range === "30d") {
    return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  }
  return null;
}

function buildVisitSearchFilter(rawQuery: string): string | null {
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

function build7DaySeries(rows: { ip_address: string; created_at: string }[]): DailyVisitPoint[] {
  const now = new Date();
  const buckets = new Map<string, { label: string; visits: number; ips: Set<string> }>();

  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - offset),
    );
    const key = day.toISOString().slice(0, 10);
    buckets.set(key, {
      label: formatter.format(day),
      visits: 0,
      ips: new Set<string>(),
    });
  }

  for (const row of rows) {
    const key = row.created_at.slice(0, 10);
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.visits += 1;
      bucket.ips.add(row.ip_address);
    }
  }

  return Array.from(buckets.entries()).map(([date, entry]) => ({
    date,
    label: entry.label,
    visits: entry.visits,
    uniqueVisitors: entry.ips.size,
  }));
}

export async function getAnalyticsData(options: {
  range?: AnalyticsRange;
  pathFilter?: string | null;
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<AdminAnalyticsResponse | null> {
  if (!hasSupabaseServerConfig()) return null;

  const range = options.range ?? "30d";
  const pathFilter = options.pathFilter?.trim() || null;
  const searchFilter = buildVisitSearchFilter(options.search || "");
  const pageSize = options.pageSize ?? 25;
  const requestedPage = options.page ?? 1;

  const supabase = getSupabaseAdminClient();
  const rangeCutoff = getRangeCutoffIso(range);

  const now = new Date();
  const todayCutoff = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  ).toISOString();
  const sevenDaysCutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const thirtyDaysCutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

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

  if (rangeCutoff) listCountQuery = listCountQuery.gte("created_at", rangeCutoff);
  if (pathFilter && pathFilter !== "all") listCountQuery = listCountQuery.eq("path", pathFilter);
  if (searchFilter) listCountQuery = listCountQuery.or(searchFilter);

  const [totalRes, todayRes, sevenRes, thirtyRes, aggRes, filteredCountRes, seriesRes] =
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
      supabase
        .from("page_visits")
        .select("ip_address, created_at")
        .gte("created_at", sevenDaysCutoff)
        .limit(5000),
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
      return {
        summary: {
          totalVisits: 0,
          uniqueVisitors: 0,
          todayVisits: 0,
          last7DaysVisits: 0,
          last30DaysVisits: 0,
        },
        dailySeries: build7DaySeries([]),
        topPages: [],
        topVisitors: [],
        visits: [],
        pagination: { page: 1, pageSize, total: 0, totalPages: 1 },
        migrationMissing: true,
      };
    }
    throw firstError;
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

  if (rangeCutoff) rowsQuery = rowsQuery.gte("created_at", rangeCutoff);
  if (pathFilter && pathFilter !== "all") rowsQuery = rowsQuery.eq("path", pathFilter);
  if (searchFilter) rowsQuery = rowsQuery.or(searchFilter);

  const rowsRes = await rowsQuery;
  if (rowsRes.error) throw rowsRes.error;

  return {
    summary: {
      totalVisits: totalRes.count ?? 0,
      uniqueVisitors: uniqueIpSet.size,
      todayVisits: todayRes.count ?? 0,
      last7DaysVisits: sevenRes.count ?? 0,
      last30DaysVisits: thirtyRes.count ?? 0,
    },
    dailySeries: build7DaySeries(seriesRes.data ?? []),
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
}
