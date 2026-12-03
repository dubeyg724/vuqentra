"use client";

import { ArrowRight, BarChart3, Globe, Inbox, Sparkles, Users } from "lucide-react";
import type { AdminAnalyticsResponse } from "@/types/analytics";
import type { InquiryCounts } from "@/lib/admin/dashboard-data";
import type { InquiryStatus, ProjectInquiryRow } from "@/types/inquiry";

interface AdminOverviewPanelProps {
  counts: InquiryCounts;
  recentInquiries: ProjectInquiryRow[];
  analytics: AdminAnalyticsResponse | null;
  onNavigateTab: (tab: "inquiries" | "analytics" | "team") => void;
  onSelectInquiry: (inquiryId: string) => void;
}

const STATUS_BADGE: Record<InquiryStatus, string> = {
  new: "bg-[#C85A32]/12 text-[#B34A24]",
  contacted: "bg-[#F5EFE6] text-[#1A1715]",
  in_progress: "bg-[#F8F4EC] text-[#1A1715]",
  closed: "bg-[#1A1715]/8 text-[#5C544D]",
};

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  closed: "Closed",
};

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function AdminOverviewPanel({
  counts,
  recentInquiries,
  analytics,
  onNavigateTab,
  onSelectInquiry,
}: AdminOverviewPanelProps) {
  const summary = analytics?.summary ?? {
    totalVisits: 0,
    uniqueVisitors: 0,
    todayVisits: 0,
    last7DaysVisits: 0,
    last30DaysVisits: 0,
  };

  const dailySeries = analytics?.dailySeries ?? [];
  const maxDailyVisits = Math.max(1, ...dailySeries.map((d) => d.visits));
  const activePipeline = counts.contacted + counts.in_progress;

  return (
    <div className="space-y-6">
      {/* Studio Overview Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
            Studio Command Center
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl text-[#1A1715] tracking-tight">
            Dashboard Overview
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab("inquiries")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] px-4 py-2 text-xs font-semibold text-white transition cursor-pointer"
          >
            <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Inquiry Inbox</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("analytics")}
            className="inline-flex items-center gap-2 rounded-xl border border-[rgba(26,23,21,0.14)] bg-white hover:border-[#C85A32] px-4 py-2 text-xs font-semibold text-[#1A1715] transition cursor-pointer"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
            <span>Inspect IP Logs</span>
          </button>
        </div>
      </div>

      {analytics?.migrationMissing && (
        <div
          role="status"
          className="rounded-2xl border border-[#C85A32]/35 bg-[#F5EFE6] px-5 py-4 text-xs sm:text-sm text-[#1A1715]"
        >
          <span className="font-semibold text-[#B34A24]">Analytics setup pending: </span>
          Run{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs">
            supabase/migrations/20261203000000_create_page_visits.sql
          </code>{" "}
          in Supabase SQL Editor to start capturing website visits and IPs.
        </div>
      )}

      {/* Top 4 KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 space-y-3 shadow-[0_10px_28px_-18px_rgba(26,23,21,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
              Total Inquiries
            </span>
            <span className="w-8 h-8 rounded-lg bg-[#F5EFE6] text-[#B34A24] flex items-center justify-center">
              <Inbox className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-3xl text-[#1A1715]">{counts.all}</span>
            <span className="rounded-full bg-[#C85A32]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#B34A24]">
              {counts.new} new
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 space-y-3 shadow-[0_10px_28px_-18px_rgba(26,23,21,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
              Active Pipeline
            </span>
            <span className="w-8 h-8 rounded-lg bg-[#F5EFE6] text-[#B34A24] flex items-center justify-center">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-3xl text-[#1A1715]">{activePipeline}</span>
            <span className="text-xs text-[#5C544D]">
              {counts.closed} closed
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 space-y-3 shadow-[0_10px_28px_-18px_rgba(26,23,21,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
              Visits (30 days)
            </span>
            <span className="w-8 h-8 rounded-lg bg-[#F5EFE6] text-[#B34A24] flex items-center justify-center">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-3xl text-[#1A1715]">
              {summary.last30DaysVisits}
            </span>
            <span className="text-xs text-[#5C544D]">
              {summary.todayVisits} today
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 space-y-3 shadow-[0_10px_28px_-18px_rgba(26,23,21,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
              Unique IPs (30d)
            </span>
            <span className="w-8 h-8 rounded-lg bg-[#F5EFE6] text-[#B34A24] flex items-center justify-center">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-serif text-3xl text-[#1A1715]">
              {summary.uniqueVisitors}
            </span>
            <span className="text-xs text-[#5C544D]">
              {summary.totalVisits} all-time
            </span>
          </div>
        </div>
      </section>

      {/* Main Split: 7-Day Traffic Chart + Top Pages */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl text-[#1A1715]">
                7-Day Traffic Overview
              </h2>
              <p className="text-xs text-[#5C544D] mt-0.5">
                Daily recorded visits across public pages (UTC)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("analytics")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] cursor-pointer"
            >
              <span>Full analytics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2.5 items-end h-44 pt-4">
            {dailySeries.map((day) => {
              const heightPct = Math.max(8, Math.round((day.visits / maxDailyVisits) * 100));
              return (
                <div
                  key={day.date}
                  className="flex flex-col items-center justify-end h-full gap-2 group"
                  title={`${day.label}: ${day.visits} visits (${day.uniqueVisitors} unique IPs)`}
                >
                  <span className="text-[11px] font-semibold text-[#1A1715] tabular-nums">
                    {day.visits}
                  </span>
                  <div className="w-full max-w-[38px] flex-1 flex items-end rounded-lg bg-[#F8F4EC] p-1">
                    <div
                      className="w-full rounded-md bg-[#C85A32] group-hover:bg-[#B34A24] transition-all"
                      style={{ height: `${day.visits === 0 ? 6 : heightPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#5C544D] whitespace-nowrap">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Pages Snapshot */}
        <div className="lg:col-span-5 rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#1A1715]">Top Pages (30d)</h2>
            <button
              type="button"
              onClick={() => onNavigateTab("analytics")}
              className="text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] cursor-pointer"
            >
              View all
            </button>
          </div>

          {!analytics || analytics.topPages.length === 0 ? (
            <p className="text-sm text-[#5C544D] py-6">
              Page traffic will appear here once public visits are recorded.
            </p>
          ) : (
            <div className="space-y-2.5">
              {analytics.topPages.slice(0, 5).map((item) => (
                <div
                  key={item.path}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F8F4EC]/75 border border-[rgba(26,23,21,0.08)] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#1A1715] truncate">{item.path}</span>
                  <span className="shrink-0 text-[#5C544D] tabular-nums">
                    <strong className="text-[#1A1715]">{item.visits}</strong> views &middot;{" "}
                    {item.uniqueVisitors} IPs
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Split: Recent Inquiries + Latest Visitor IPs */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Recent Project Inquiries */}
        <div className="lg:col-span-7 rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#1A1715]">Recent Inquiries</h2>
            <button
              type="button"
              onClick={() => onNavigateTab("inquiries")}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] cursor-pointer"
            >
              <span>Manage all</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="text-sm text-[#5C544D] py-4">No project inquiries yet.</p>
          ) : (
            <div className="divide-y divide-[rgba(26,23,21,0.08)]">
              {recentInquiries.slice(0, 5).map((inq) => (
                <button
                  key={inq.id}
                  type="button"
                  onClick={() => onSelectInquiry(inq.id)}
                  className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-[#F8F4EC]/60 px-2 -mx-2 rounded-lg transition cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#1A1715] truncate">
                      {inq.full_name}
                    </div>
                    <div className="text-xs text-[#5C544D] truncate">
                      {inq.service_type} &middot; {inq.phone}
                    </div>
                  </div>
                  <div className="shrink-0 text-right space-y-1">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${STATUS_BADGE[inq.status]}`}
                    >
                      {STATUS_LABEL[inq.status]}
                    </span>
                    <div className="text-[10px] text-[#5C544D]">
                      {formatShortDate(inq.created_at)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Latest Visitor IPs */}
        <div className="lg:col-span-5 rounded-2xl border border-[rgba(26,23,21,0.1)] bg-white p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#1A1715]">Latest Visitor IPs</h2>
            <button
              type="button"
              onClick={() => onNavigateTab("analytics")}
              className="text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] cursor-pointer"
            >
              Inspect logs
            </button>
          </div>

          {!analytics || analytics.visits.length === 0 ? (
            <p className="text-sm text-[#5C544D] py-4">No visitor IPs logged yet.</p>
          ) : (
            <div className="divide-y divide-[rgba(26,23,21,0.08)]">
              {analytics.visits.slice(0, 5).map((visit) => (
                <div
                  key={visit.id}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-mono font-semibold text-[#1A1715] truncate">
                      {visit.ip_address}
                    </div>
                    <div className="text-[11px] text-[#5C544D] truncate">
                      {visit.path}
                      {visit.city || visit.country
                        ? ` • ${[visit.city, visit.country].filter(Boolean).join(", ")}`
                        : ""}
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] text-[#5C544D]">
                    {formatShortDate(visit.created_at)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
