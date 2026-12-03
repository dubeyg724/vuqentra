export type DeviceType = "desktop" | "mobile" | "tablet";

export type AnalyticsRange = "today" | "7d" | "30d" | "all";

export interface PageVisitRow {
  id: string;
  path: string;
  ip_address: string;
  country: string | null;
  region: string | null;
  city: string | null;
  referrer: string | null;
  user_agent: string | null;
  device_type: DeviceType;
  browser: string | null;
  created_at: string;
}

export interface AnalyticsSummary {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  last7DaysVisits: number;
  last30DaysVisits: number;
}

export interface TopPageStat {
  path: string;
  visits: number;
  uniqueVisitors: number;
}

export interface TopVisitorIpStat {
  ip_address: string;
  visits: number;
  country: string | null;
  city: string | null;
  last_seen: string;
}

export interface DailyVisitPoint {
  date: string;
  label: string;
  visits: number;
  uniqueVisitors: number;
}

export interface AdminAnalyticsResponse {
  summary: AnalyticsSummary;
  dailySeries?: DailyVisitPoint[];
  topPages: TopPageStat[];
  topVisitors: TopVisitorIpStat[];
  visits: PageVisitRow[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  migrationMissing?: boolean;
}
