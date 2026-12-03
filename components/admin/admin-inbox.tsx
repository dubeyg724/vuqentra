"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Inbox,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Shield,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { AdminAnalyticsPanel } from "@/components/admin/admin-analytics-panel";
import { AdminTeamPanel, type CurrentAdminInfo } from "@/components/admin/admin-team-panel";
import {
  buildWhatsAppReplyUrl,
  getInquiryReferenceId,
  InquiryDetailDrawer,
} from "@/components/admin/inquiry-detail-drawer";
import { SERVICE_OPTIONS, type InquiryStatus, type ProjectInquiryRow } from "@/types/inquiry";

const statusOptions: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "closed", label: "Closed" },
];

const statusStyles: Record<InquiryStatus, string> = {
  new: "bg-terracotta-accessible/10 text-terracotta-accessible",
  contacted: "bg-sand text-espresso-ink",
  in_progress: "bg-paper text-espresso-ink",
  closed: "bg-espresso-ink/5 text-ink-muted",
};

interface InquiryCounts {
  all: number;
  new: number;
  contacted: number;
  in_progress: number;
  closed: number;
}

interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

interface AdminInboxProps {
  currentUser: CurrentAdminInfo;
}

export function AdminInbox({ currentUser }: AdminInboxProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"inquiries" | "analytics" | "team">("inquiries");

  // Server-backed query state
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "all">("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [reloadNonce, setReloadNonce] = useState(0);

  // Data state
  const [inquiries, setInquiries] = useState<ProjectInquiryRow[]>([]);
  const [counts, setCounts] = useState<InquiryCounts>({
    all: 0,
    new: 0,
    contacted: 0,
    in_progress: 0,
    closed: 0,
  });
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: 25,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Drawer & bulk selection state
  const [drawerInquiryId, setDrawerInquiryId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [updatingSingle, setUpdatingSingle] = useState(false);
  const [deletingSingle, setDeletingSingle] = useState(false);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);

  const handleUnauthorized = useCallback(() => {
    router.replace("/admin/login");
  }, [router]);

  // Debounce search input -> resets page to 1 when search changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;

    const query = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
      sort: sortOrder,
    });
    if (statusFilter !== "all") query.set("status", statusFilter);
    if (serviceFilter !== "all") query.set("service", serviceFilter);
    if (debouncedSearch) query.set("q", debouncedSearch);

    fetch(`/api/admin/inquiries?${query.toString()}`, { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) {
          handleUnauthorized();
          return null;
        }
        const result = (await response.json()) as {
          inquiries?: ProjectInquiryRow[];
          counts?: InquiryCounts;
          pagination?: PaginationState;
          message?: string;
        };
        if (!response.ok) {
          throw new Error(result.message ?? "Unable to load inquiries.");
        }
        return result;
      })
      .then((result) => {
        if (cancelled || !result) return;
        setError("");
        setInquiries(result.inquiries ?? []);
        if (result.counts) setCounts(result.counts);
        if (result.pagination) setPagination(result.pagination);
        setSelectedIds([]);
        setConfirmBulkDelete(false);
      })
      .catch((loadError: unknown) => {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries.");
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    page,
    pageSize,
    sortOrder,
    statusFilter,
    serviceFilter,
    debouncedSearch,
    reloadNonce,
    handleUnauthorized,
  ]);

  function triggerRefresh() {
    if (refreshing || loading) return;
    setRefreshing(true);
    setError("");
    setReloadNonce((n) => n + 1);
  }

  const drawerIndex = drawerInquiryId
    ? inquiries.findIndex((item) => item.id === drawerInquiryId)
    : -1;
  const drawerInquiry = drawerIndex >= 0 ? inquiries[drawerIndex] : null;

  const allCurrentPageSelected =
    inquiries.length > 0 && inquiries.every((item) => selectedIds.includes(item.id));

  function toggleSelectAllOnPage() {
    if (allCurrentPageSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(inquiries.map((item) => item.id));
    }
    setConfirmBulkDelete(false);
  }

  function toggleRowSelection(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setConfirmBulkDelete(false);
  }

  async function updateSingleStatus(id: string, status: InquiryStatus) {
    if (updatingSingle) return;
    setUpdatingSingle(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      const result = (await response.json()) as {
        inquiry?: ProjectInquiryRow;
        message?: string;
      };
      if (!response.ok || !result.inquiry) {
        throw new Error(result.message ?? "Unable to update inquiry status.");
      }
      setReloadNonce((n) => n + 1);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update inquiry.");
    } finally {
      setUpdatingSingle(false);
    }
  }

  async function deleteSingleInquiry(id: string) {
    if (deletingSingle) return;
    setDeletingSingle(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to delete inquiry.");
      }
      setDrawerInquiryId(null);
      setReloadNonce((n) => n + 1);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete inquiry.");
    } finally {
      setDeletingSingle(false);
    }
  }

  async function runBulkStatusUpdate(status: InquiryStatus) {
    if (bulkBusy || selectedIds.length === 0) return;
    setBulkBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds, status }),
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to update selected inquiries.");
      }
      setSelectedIds([]);
      setReloadNonce((n) => n + 1);
    } catch (bulkError) {
      setError(
        bulkError instanceof Error ? bulkError.message : "Unable to update selected inquiries.",
      );
    } finally {
      setBulkBusy(false);
    }
  }

  async function runBulkDelete() {
    if (bulkBusy || selectedIds.length === 0) return;
    setBulkBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });
      if (response.status === 401) {
        handleUnauthorized();
        return;
      }
      const result = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to delete selected inquiries.");
      }
      setSelectedIds([]);
      setConfirmBulkDelete(false);
      setDrawerInquiryId(null);
      setReloadNonce((n) => n + 1);
    } catch (bulkError) {
      setError(
        bulkError instanceof Error ? bulkError.message : "Unable to delete selected inquiries.",
      );
    } finally {
      setBulkBusy(false);
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  }

  const startItem =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.pageSize + 1;
  const endItem = Math.min(pagination.total, pagination.page * pagination.pageSize);
  const pageNumbers = getPageNumbers(pagination.page, pagination.totalPages);

  return (
    <main className="min-h-screen bg-ivory text-espresso-ink">
      <header className="border-b border-ink-subtle bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="Back to Vuqentra home"
              className="rounded-full border border-ink-subtle p-2 text-ink-muted transition hover:text-terracotta-accessible"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </Link>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta-accessible">
                Vuqentra
              </p>
              <h1 className="font-serif text-xl sm:text-2xl">Admin workspace</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <nav
              aria-label="Admin sections"
              className="flex rounded-full border border-ink-subtle bg-paper p-1"
            >
              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  activeTab === "inquiries"
                    ? "bg-white text-espresso-ink shadow-xs"
                    : "text-ink-muted hover:text-espresso-ink"
                }`}
              >
                <Inbox aria-hidden="true" className="h-3.5 w-3.5" />
                Inquiries
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("analytics")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  activeTab === "analytics"
                    ? "bg-white text-espresso-ink shadow-xs"
                    : "text-ink-muted hover:text-espresso-ink"
                }`}
              >
                <BarChart3 aria-hidden="true" className="h-3.5 w-3.5" />
                Analytics
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("team")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                  activeTab === "team"
                    ? "bg-white text-espresso-ink shadow-xs"
                    : "text-ink-muted hover:text-espresso-ink"
                }`}
              >
                <Shield aria-hidden="true" className="h-3.5 w-3.5" />
                Admin &amp; security
              </button>
            </nav>

            <span className="hidden rounded-full border border-ink-subtle bg-paper px-3 py-1.5 font-mono text-[11px] text-ink-muted md:inline-block">
              @{currentUser.username}
            </span>

            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 rounded-full border border-ink-subtle px-4 py-2 text-sm text-espresso-ink transition hover:border-terracotta-accessible hover:text-terracotta-accessible"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {activeTab === "analytics" ? (
          <AdminAnalyticsPanel onUnauthorized={handleUnauthorized} />
        ) : activeTab === "team" ? (
          <div>
            <div className="mb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Access management
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
                Admins &amp; credentials
              </h2>
            </div>
            <AdminTeamPanel currentUser={currentUser} onUnauthorized={handleUnauthorized} />
          </div>
        ) : (
          <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Private admin area
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Incoming projects</h2>
              </div>
              <button
                type="button"
                onClick={triggerRefresh}
                disabled={refreshing || loading}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-ink-subtle bg-white px-4 py-2.5 text-sm transition hover:border-terracotta-accessible disabled:opacity-50"
              >
                <RefreshCw
                  aria-hidden="true"
                  className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh inbox
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-terracotta-accessible/40 bg-sand px-4 py-3 text-sm text-terracotta-accessible"
              >
                {error}
              </div>
            )}

            {/* True Database KPI Cards */}
            <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter("all");
                  setPage(1);
                }}
                aria-pressed={statusFilter === "all"}
                className={`rounded-2xl border p-4 text-left transition ${
                  statusFilter === "all"
                    ? "border-terracotta-accessible bg-sand/50"
                    : "border-ink-subtle bg-white hover:border-terracotta-accessible/50"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  All leads
                </p>
                <p className="mt-2 font-serif text-3xl">{loading ? "—" : counts.all}</p>
              </button>

              {statusOptions.map((option) => {
                const activeFilter = statusFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setStatusFilter((current) =>
                        current === option.value ? "all" : option.value,
                      );
                      setPage(1);
                    }}
                    aria-pressed={activeFilter}
                    className={`rounded-2xl border p-4 text-left transition ${
                      activeFilter
                        ? "border-terracotta-accessible bg-sand/50"
                        : "border-ink-subtle bg-white hover:border-terracotta-accessible/50"
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {option.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl">
                      {loading ? "—" : counts[option.value]}
                    </p>
                  </button>
                );
              })}
            </section>

            {/* Search, Filter & Sort Toolbar */}
            <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto]">
              <label className="relative min-w-0">
                <Search
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                />
                <span className="sr-only">Search inquiries</span>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search reference ID (VQ-...), name, phone, email, or details"
                  className="w-full rounded-xl border border-ink-subtle bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-terracotta-accessible"
                />
              </label>

              <label>
                <span className="sr-only">Filter by status</span>
                <select
                  value={statusFilter}
                  onChange={(event) => {
                    setStatusFilter(event.target.value as InquiryStatus | "all");
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-ink-subtle bg-white px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
                >
                  <option value="all">All statuses</option>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span className="sr-only">Filter by service</span>
                <select
                  value={serviceFilter}
                  onChange={(event) => {
                    setServiceFilter(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-ink-subtle bg-white px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
                >
                  <option value="all">All services</option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span className="sr-only">Sort order</span>
                <select
                  value={sortOrder}
                  onChange={(event) => {
                    setSortOrder(event.target.value as "newest" | "oldest");
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-ink-subtle bg-white px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </label>

              <label>
                <span className="sr-only">Rows per page</span>
                <select
                  value={pageSize}
                  onChange={(event) => {
                    setPageSize(Number(event.target.value));
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-ink-subtle bg-white px-3.5 py-2.5 text-sm outline-none focus:border-terracotta-accessible"
                >
                  <option value={25}>25 / page</option>
                  <option value={50}>50 / page</option>
                  <option value={100}>100 / page</option>
                </select>
              </label>
            </div>

            {/* Bulk Actions Bar */}
            {selectedIds.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-terracotta-accessible/40 bg-sand/70 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-espresso-ink">
                    {selectedIds.length} selected
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIds([]);
                      setConfirmBulkDelete(false);
                    }}
                    className="font-mono text-[11px] uppercase tracking-wider text-ink-muted underline underline-offset-2 hover:text-espresso-ink"
                  >
                    Clear
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      disabled={bulkBusy}
                      onClick={() => void runBulkStatusUpdate(option.value)}
                      className="rounded-full border border-ink-subtle bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso-ink transition hover:border-terracotta-accessible disabled:opacity-50"
                    >
                      Mark {option.label}
                    </button>
                  ))}

                  {confirmBulkDelete ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={bulkBusy}
                        onClick={() => void runBulkDelete()}
                        className="rounded-full bg-terracotta-accessible px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-50"
                      >
                        {bulkBusy ? "Deleting…" : `Confirm delete (${selectedIds.length})`}
                      </button>
                      <button
                        type="button"
                        disabled={bulkBusy}
                        onClick={() => setConfirmBulkDelete(false)}
                        className="rounded-full border border-ink-subtle bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={bulkBusy}
                      onClick={() => setConfirmBulkDelete(true)}
                      className="inline-flex items-center gap-1 rounded-full border border-terracotta-accessible/40 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-terracotta-accessible transition hover:border-terracotta-accessible disabled:opacity-50"
                    >
                      <Trash2 aria-hidden="true" className="h-3 w-3" />
                      Delete selected
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Scalable Inquiries Table / Mobile Cards */}
            <section className="overflow-hidden rounded-2xl border border-ink-subtle bg-white">
              {loading ? (
                <p className="p-8 text-sm text-ink-muted">Loading inquiries…</p>
              ) : inquiries.length === 0 ? (
                <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
                  <Inbox aria-hidden="true" className="mb-3 h-8 w-8 text-terracotta-accessible" />
                  <p className="font-medium">No matching inquiries</p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {debouncedSearch || statusFilter !== "all" || serviceFilter !== "all"
                      ? "Try clearing your search or filters."
                      : "New project submissions will appear here."}
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-ink-subtle bg-paper font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                          <th className="w-10 px-4 py-3.5">
                            <input
                              type="checkbox"
                              checked={allCurrentPageSelected}
                              onChange={toggleSelectAllOnPage}
                              aria-label="Select all inquiries on this page"
                              className="h-4 w-4 rounded border-ink-subtle accent-terracotta-accessible"
                            />
                          </th>
                          <th className="px-4 py-3.5">Lead</th>
                          <th className="px-4 py-3.5">Contact</th>
                          <th className="px-4 py-3.5">Service &amp; budget</th>
                          <th className="px-4 py-3.5">Status</th>
                          <th className="px-4 py-3.5">Received</th>
                          <th className="px-4 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink-subtle">
                        {inquiries.map((inquiry) => {
                          const isChecked = selectedIds.includes(inquiry.id);
                          const isOpen = drawerInquiryId === inquiry.id;
                          const waUrl = buildWhatsAppReplyUrl(inquiry);

                          return (
                            <tr
                              key={inquiry.id}
                              onClick={() => setDrawerInquiryId(inquiry.id)}
                              className={`cursor-pointer transition hover:bg-paper ${
                                isOpen ? "bg-sand/60" : isChecked ? "bg-sand/30" : "bg-white"
                              }`}
                            >
                              <td
                                className="px-4 py-3.5"
                                onClick={(event) => event.stopPropagation()}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => toggleRowSelection(inquiry.id)}
                                  aria-label={`Select ${inquiry.full_name}`}
                                  className="h-4 w-4 rounded border-ink-subtle accent-terracotta-accessible"
                                />
                              </td>
                              <td className="px-4 py-3.5">
                                <div className="font-mono text-[10px] uppercase tracking-wider text-terracotta-accessible">
                                  {getInquiryReferenceId(inquiry.id)}
                                </div>
                                <div className="font-medium text-espresso-ink">
                                  {inquiry.full_name}
                                </div>
                                <div className="mt-0.5 max-w-xs truncate text-xs text-ink-muted">
                                  {inquiry.project_details}
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-xs">
                                <div className="font-mono text-espresso-ink">{inquiry.phone}</div>
                                <div className="mt-0.5 max-w-[200px] truncate text-ink-muted">
                                  {inquiry.email || "No email"}
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-xs">
                                <div className="font-medium text-espresso-ink">
                                  {inquiry.service_type}
                                </div>
                                <div className="mt-0.5 text-ink-muted">
                                  {inquiry.budget || "Not specified"}
                                </div>
                              </td>
                              <td className="px-4 py-3.5">
                                <span
                                  className={`inline-block rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${
                                    statusStyles[inquiry.status]
                                  }`}
                                >
                                  {
                                    statusOptions.find((opt) => opt.value === inquiry.status)
                                      ?.label
                                  }
                                </span>
                              </td>
                              <td className="whitespace-nowrap px-4 py-3.5 text-xs text-ink-muted">
                                {formatDate(inquiry.created_at)}
                              </td>
                              <td
                                className="px-4 py-3.5 text-right"
                                onClick={(event) => event.stopPropagation()}
                              >
                                <div className="inline-flex items-center gap-1.5">
                                  {waUrl && (
                                    <a
                                      href={waUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Message ${inquiry.full_name} on WhatsApp`}
                                      className="rounded-full border border-ink-subtle p-1.5 text-terracotta-accessible transition hover:border-terracotta-accessible"
                                    >
                                      <MessageCircle aria-hidden="true" className="h-3.5 w-3.5" />
                                    </a>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => setDrawerInquiryId(inquiry.id)}
                                    className="rounded-full border border-ink-subtle px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso-ink transition hover:border-terracotta-accessible"
                                  >
                                    View
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Compact Cards */}
                  <div className="divide-y divide-ink-subtle md:hidden">
                    {inquiries.map((inquiry) => {
                      const isChecked = selectedIds.includes(inquiry.id);
                      return (
                        <div
                          key={inquiry.id}
                          className={`flex items-start gap-3 p-4 ${
                            isChecked ? "bg-sand/30" : "bg-white"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleRowSelection(inquiry.id)}
                            aria-label={`Select ${inquiry.full_name}`}
                            className="mt-1 h-4 w-4 shrink-0 rounded border-ink-subtle accent-terracotta-accessible"
                          />
                          <button
                            type="button"
                            onClick={() => setDrawerInquiryId(inquiry.id)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-terracotta-accessible">
                                  {getInquiryReferenceId(inquiry.id)}
                                </p>
                                <p className="truncate font-medium">{inquiry.full_name}</p>
                              </div>
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide ${
                                  statusStyles[inquiry.status]
                                }`}
                              >
                                {
                                  statusOptions.find((opt) => opt.value === inquiry.status)
                                    ?.label
                                }
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-ink-muted">
                              {inquiry.service_type}
                            </p>
                            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-muted">
                              <span className="truncate font-mono">{inquiry.phone}</span>
                              <span className="shrink-0">{formatDate(inquiry.created_at)}</span>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Pagination Footer */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-ink-subtle bg-paper px-4 py-3.5 text-xs text-ink-muted sm:flex-row">
                <p>
                  Showing <span className="font-semibold text-espresso-ink">{startItem}</span>–
                  <span className="font-semibold text-espresso-ink">{endItem}</span> of{" "}
                  <span className="font-semibold text-espresso-ink">{pagination.total}</span>{" "}
                  inquiries
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={pagination.page <= 1 || loading}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-subtle bg-white px-3 py-1.5 font-mono text-[11px] text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
                    Prev
                  </button>

                  {pageNumbers.map((item, idx) =>
                    item === "ellipsis" ? (
                      <span key={`ellipsis-${idx}`} className="px-1.5">
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        disabled={loading}
                        onClick={() => setPage(item)}
                        aria-current={item === pagination.page ? "page" : undefined}
                        className={`min-w-8 rounded-full px-2.5 py-1.5 font-mono text-[11px] transition ${
                          item === pagination.page
                            ? "bg-terracotta-accessible font-semibold text-white"
                            : "border border-ink-subtle bg-white text-espresso-ink hover:border-terracotta-accessible"
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    disabled={pagination.page >= pagination.totalPages || loading}
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-subtle bg-white px-3 py-1.5 font-mono text-[11px] text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      <InquiryDetailDrawer
        key={drawerInquiry?.id ?? "closed"}
        inquiry={drawerInquiry}
        hasPrev={drawerIndex > 0}
        hasNext={drawerIndex >= 0 && drawerIndex < inquiries.length - 1}
        updating={updatingSingle}
        deleting={deletingSingle}
        onClose={() => setDrawerInquiryId(null)}
        onPrev={() => {
          if (drawerIndex > 0) setDrawerInquiryId(inquiries[drawerIndex - 1].id);
        }}
        onNext={() => {
          if (drawerIndex >= 0 && drawerIndex < inquiries.length - 1) {
            setDrawerInquiryId(inquiries[drawerIndex + 1].id);
          }
        }}
        onUpdateStatus={updateSingleStatus}
        onDelete={deleteSingleInquiry}
      />
    </main>
  );
}
