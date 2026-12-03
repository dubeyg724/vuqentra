"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from "lucide-react";
import type {
  AdminAnalyticsResponse,
  AnalyticsRange,
  DeviceType,
} from "@/types/analytics";

interface AdminAnalyticsPanelProps {
  onUnauthorized: () => void;
  initialData?: AdminAnalyticsResponse | null;
}

const RANGE_OPTIONS: { value: AnalyticsRange; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "all", label: "All time" },
];

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatLocation(city: string | null, country: string | null) {
  if (city && country) return `${city}, ${country}`;
  if (country) return country;
  if (city) return city;
  return "Local / Unknown";
}

function DeviceIcon({ type }: { type: DeviceType }) {
  if (type === "mobile") return <Smartphone className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />;
  if (type === "tablet") return <Tablet className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />;
  return <Monitor className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />;
}

export function AdminAnalyticsPanel({
  onUnauthorized,
  initialData = null,
}: AdminAnalyticsPanelProps) {
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const [pathFilter, setPathFilter] = useState<string>("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const [data, setData] = useState<AdminAnalyticsResponse | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [refreshing, setRefreshing] = useState(false);
  const [pruning, setPruning] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const isFirstSearchEffect = useRef(true);
  const skippedInitialFetch = useRef(Boolean(initialData));

  useEffect(() => {
    if (isFirstSearchEffect.current) {
      isFirstSearchEffect.current = false;
      return;
    }
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (
      skippedInitialFetch.current &&
      range === "30d" &&
      page === 1 &&
      pathFilter === "all" &&
      !debouncedSearch &&
      reloadNonce === 0
    ) {
      skippedInitialFetch.current = false;
      return;
    }
    skippedInitialFetch.current = false;

    const controller = new AbortController();

    async function fetchAnalytics() {
      try {
        const params = new URLSearchParams({
          range,
          page: String(page),
          pageSize: "25",
        });
        if (pathFilter !== "all") params.set("path", pathFilter);
        if (debouncedSearch) params.set("search", debouncedSearch);

        const res = await fetch(`/api/admin/analytics?${params.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (res.status === 401) {
          onUnauthorized();
          return;
        }

        const json = await res.json();
        if (!res.ok) {
          setError(json.message || "Unable to load analytics right now.");
          return;
        }

        setData(json as AdminAnalyticsResponse);
        setError("");
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("[Admin analytics] Fetch failed:", err);
        setError("Network error while loading analytics.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    }

    void fetchAnalytics();

    return () => controller.abort();
  }, [range, page, pathFilter, debouncedSearch, reloadNonce, onUnauthorized]);

  const triggerRefresh = () => {
    if (refreshing || loading) return;
    setRefreshing(true);
    setError("");
    setReloadNonce((n) => n + 1);
  };

  const handlePruneOld = async () => {
    setPruning(true);
    setError("");
    setNotice("");

    try {
      const res = await fetch("/api/admin/analytics?olderThan=90d", {
        method: "DELETE",
      });
      if (res.status === 401) {
        onUnauthorized();
        return;
      }
      const json = await res.json();
      if (!res.ok) {
        setError(json.message || "Unable to prune old visit logs.");
        return;
      }
      setNotice(`Removed ${json.deletedCount ?? 0} visit log(s) older than 90 days.`);
      setRefreshing(true);
      setReloadNonce((n) => n + 1);
    } catch {
      setError("Network error while pruning visit logs.");
    } finally {
      setPruning(false);
    }
  };

  const summary = data?.summary ?? {
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
    last7DaysVisits: 0,
    last30DaysVisits: 0,
  };

  const pagination = data?.pagination ?? {
    page: 1,
    pageSize: 25,
    total: 0,
    totalPages: 1,
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
            Traffic &amp; Visitor Telemetry
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Website analytics</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-full border border-ink-subtle bg-paper p-1">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setRange(opt.value);
                  setPage(1);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  range === opt.value
                    ? "bg-white text-espresso-ink shadow-xs"
                    : "text-ink-muted hover:text-espresso-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={triggerRefresh}
            disabled={refreshing || loading}
            className="inline-flex items-center gap-2 rounded-full border border-ink-subtle bg-white px-4 py-2 text-sm transition hover:border-terracotta-accessible disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {data?.migrationMissing && (
        <div
          role="status"
          className="rounded-2xl border border-terracotta-accessible/40 bg-sand p-5 text-sm text-espresso-ink space-y-1.5"
        >
          <div className="font-semibold text-terracotta-accessible">
            Database table setup needed
          </div>
          <p className="text-ink-muted leading-relaxed">
            Run{" "}
            <code className="rounded bg-white px-1.5 py-0.5 text-xs">
              supabase/migrations/20261203000000_create_page_visits.sql
            </code>{" "}
            in your Supabase SQL Editor to start recording website visits and visitor IPs.
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-terracotta-accessible/40 bg-sand px-4 py-3 text-sm text-terracotta-accessible"
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-ink-subtle bg-paper px-4 py-3 text-sm text-espresso-ink"
        >
          {notice}
        </div>
      )}

      {/* KPI Summary Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-ink-subtle bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <span>All-Time Visits</span>
            <Globe className="h-3.5 w-3.5 text-terracotta-accessible" aria-hidden="true" />
          </div>
          <div className="mt-2 font-serif text-3xl text-espresso-ink">
            {summary.totalVisits}
          </div>
        </div>

        <div className="rounded-2xl border border-ink-subtle bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <span>Unique IPs ({range})</span>
            <Users className="h-3.5 w-3.5 text-terracotta-accessible" aria-hidden="true" />
          </div>
          <div className="mt-2 font-serif text-3xl text-espresso-ink">
            {summary.uniqueVisitors}
          </div>
        </div>

        <div className="rounded-2xl border border-ink-subtle bg-white p-4 sm:p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Today (UTC)
          </div>
          <div className="mt-2 font-serif text-3xl text-espresso-ink">
            {summary.todayVisits}
          </div>
        </div>

        <div className="rounded-2xl border border-ink-subtle bg-white p-4 sm:p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Last 7 Days
          </div>
          <div className="mt-2 font-serif text-3xl text-espresso-ink">
            {summary.last7DaysVisits}
          </div>
        </div>
      </section>

      {/* Top Pages & Top Visitor IPs */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Top Pages */}
        <div className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl text-espresso-ink">Top Pages</h3>
            {pathFilter !== "all" && (
              <button
                type="button"
                onClick={() => {
                  setPathFilter("all");
                  setPage(1);
                }}
                className="text-xs font-semibold text-terracotta-accessible underline cursor-pointer"
              >
                Clear page filter
              </button>
            )}
          </div>

          {!data || data.topPages.length === 0 ? (
            <p className="text-sm text-ink-muted">No recorded page visits in this window yet.</p>
          ) : (
            <div className="space-y-2">
              {data.topPages.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    setPathFilter(pathFilter === item.path ? "all" : item.path);
                    setPage(1);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition cursor-pointer ${
                    pathFilter === item.path
                      ? "border-terracotta-accessible bg-sand"
                      : "border-ink-subtle bg-paper/60 hover:bg-paper"
                  }`}
                >
                  <span className="font-medium text-espresso-ink truncate">{item.path}</span>
                  <span className="shrink-0 text-ink-muted">
                    <strong className="text-espresso-ink">{item.visits}</strong> visits &middot;{" "}
                    {item.uniqueVisitors} IPs
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Top Visitor IPs */}
        <div className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-6 space-y-4">
          <h3 className="font-serif text-xl text-espresso-ink">Top Visitor IPs</h3>

          {!data || data.topVisitors.length === 0 ? (
            <p className="text-sm text-ink-muted">No IP activity recorded in this window yet.</p>
          ) : (
            <div className="space-y-2">
              {data.topVisitors.map((visitor) => (
                <button
                  key={visitor.ip_address}
                  type="button"
                  onClick={() => {
                    setSearchInput(visitor.ip_address);
                    setPage(1);
                  }}
                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-ink-subtle bg-paper/60 hover:bg-paper px-3.5 py-2.5 text-left text-xs transition cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-mono font-semibold text-espresso-ink truncate">
                      {visitor.ip_address}
                    </div>
                    <div className="text-[11px] text-ink-muted truncate">
                      {formatLocation(visitor.city, visitor.country)}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-semibold text-espresso-ink">
                      {visitor.visits} visits
                    </div>
                    <div className="text-[10px] text-ink-muted">
                      {formatDateTime(visitor.last_seen)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Visits Log */}
      <section className="rounded-2xl border border-ink-subtle bg-white overflow-hidden">
        <div className="border-b border-ink-subtle bg-paper/60 p-4 sm:p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-serif text-xl text-espresso-ink">Recent Visit Log</h3>
            <p className="text-xs text-ink-muted mt-0.5">
              {pagination.total} matching visits in selected range
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-muted"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search IP, path, city..."
                aria-label="Search visit logs"
                className="w-56 rounded-full border border-ink-subtle bg-white pl-8 pr-3.5 py-1.5 text-xs text-espresso-ink placeholder:text-ink-muted focus:border-terracotta-accessible focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => void handlePruneOld()}
              disabled={pruning}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-subtle bg-white px-3.5 py-1.5 text-xs text-ink-muted hover:border-terracotta-accessible hover:text-terracotta-accessible transition disabled:opacity-50 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{pruning ? "Cleaning..." : "Prune >90d"}</span>
            </button>
          </div>
        </div>

        {loading && !data ? (
          <div className="p-8 text-center text-sm text-ink-muted">Loading visit logs...</div>
        ) : !data || data.visits.length === 0 ? (
          <div className="p-8 text-center text-sm text-ink-muted">
            No visit logs match the current filter.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ink-subtle bg-paper text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">IP Address</th>
                    <th className="px-4 py-3">Page</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Device / Browser</th>
                    <th className="px-4 py-3">Referrer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-subtle">
                  {data.visits.map((visit) => (
                    <tr key={visit.id} className="hover:bg-paper/40 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap text-ink-muted">
                        {formatDateTime(visit.created_at)}
                      </td>
                      <td className="px-4 py-3 font-mono font-medium text-espresso-ink whitespace-nowrap">
                        {visit.ip_address}
                      </td>
                      <td className="px-4 py-3 font-medium text-espresso-ink">
                        {visit.path}
                      </td>
                      <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
                        {formatLocation(visit.city, visit.country)}
                      </td>
                      <td className="px-4 py-3 text-ink-muted whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <DeviceIcon type={visit.device_type} />
                          <span className="capitalize">{visit.device_type}</span>
                          {visit.browser ? ` / ${visit.browser}` : ""}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-muted max-w-[220px] truncate">
                        {visit.referrer || "Direct"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-ink-subtle">
              {data.visits.map((visit) => (
                <div key={visit.id} className="p-4 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-espresso-ink">
                      {visit.ip_address}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      {formatDateTime(visit.created_at)}
                    </span>
                  </div>
                  <div className="font-medium text-espresso-ink">{visit.path}</div>
                  <div className="flex items-center justify-between text-[11px] text-ink-muted">
                    <span>{formatLocation(visit.city, visit.country)}</span>
                    <span className="capitalize">
                      {visit.device_type}
                      {visit.browser ? ` / ${visit.browser}` : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="border-t border-ink-subtle px-4 py-3 flex items-center justify-between text-xs text-ink-muted">
                <span>
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-subtle px-3 py-1 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-subtle px-3 py-1 disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
