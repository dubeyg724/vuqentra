"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Inbox,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
} from "lucide-react";
import Link from "next/link";
import type { InquiryStatus, ProjectInquiryRow } from "@/types/inquiry";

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

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function AdminInbox() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<ProjectInquiryRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadInquiries = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    else setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/inquiries", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const result = (await response.json()) as {
        inquiries?: ProjectInquiryRow[];
        message?: string;
      };
      if (!response.ok) throw new Error(result.message ?? "Unable to load inquiries.");

      const nextInquiries = result.inquiries ?? [];
      setInquiries(nextInquiries);
      setSelectedId((current) => current ?? nextInquiries[0]?.id ?? null);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  const visibleInquiries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      const matchesStatus = statusFilter === "all" || inquiry.status === statusFilter;
      const searchContent = [
        inquiry.full_name,
        inquiry.phone,
        inquiry.email ?? "",
        inquiry.service_type,
        inquiry.project_details,
      ].join(" ").toLowerCase();
      return matchesStatus && (!normalizedSearch || searchContent.includes(normalizedSearch));
    });
  }, [inquiries, search, statusFilter]);

  const selectedInquiry =
    visibleInquiries.find((inquiry) => inquiry.id === selectedId) ??
    visibleInquiries[0] ??
    null;

  async function updateStatus(status: InquiryStatus) {
    if (!selectedInquiry || updating) return;
    setUpdating(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${selectedInquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = (await response.json()) as {
        inquiry?: ProjectInquiryRow;
        message?: string;
      };
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok || !result.inquiry) {
        throw new Error(result.message ?? "Unable to update inquiry status.");
      }
      const updatedInquiry = result.inquiry;
      setInquiries((current) =>
        current.map((inquiry) => inquiry.id === updatedInquiry.id ? updatedInquiry : inquiry),
      );
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update inquiry.");
    } finally {
      setUpdating(false);
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-ivory text-espresso-ink">
      <header className="border-b border-ink-subtle bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Back to Vuqentra home" className="rounded-full border border-ink-subtle p-2 text-ink-muted transition hover:text-terracotta-accessible">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </Link>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta-accessible">Vuqentra</p>
              <h1 className="font-serif text-xl sm:text-2xl">Project inquiry inbox</h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-2 rounded-full border border-ink-subtle px-4 py-2 text-sm text-espresso-ink transition hover:border-terracotta-accessible hover:text-terracotta-accessible"
          >
            <LogOut aria-hidden="true" className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Private admin area</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Incoming projects</h2>
          </div>
          <button
            type="button"
            onClick={() => void loadInquiries(true)}
            disabled={refreshing || loading}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ink-subtle bg-white px-4 py-2.5 text-sm transition hover:border-terracotta-accessible disabled:opacity-50"
          >
            <RefreshCw aria-hidden="true" className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh inbox
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-xl border border-terracotta-accessible/40 bg-sand px-4 py-3 text-sm text-terracotta-accessible">
            {error}
          </div>
        )}

        <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {statusOptions.map((option) => {
            const count = inquiries.filter((inquiry) => inquiry.status === option.value).length;
            return (
              <div key={option.value} className="rounded-2xl border border-ink-subtle bg-white p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">{option.label}</p>
                <p className="mt-2 font-serif text-3xl">{loading ? "—" : count}</p>
              </div>
            );
          })}
        </section>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <label className="relative min-w-0 flex-1">
            <Search aria-hidden="true" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <span className="sr-only">Search inquiries</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, service, or message"
              className="w-full rounded-xl border border-ink-subtle bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-terracotta-accessible"
            />
          </label>
          <label>
            <span className="sr-only">Filter by status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as InquiryStatus | "all")}
              className="w-full rounded-xl border border-ink-subtle bg-white px-4 py-3 text-sm outline-none focus:border-terracotta-accessible sm:min-w-44"
            >
              <option value="all">All statuses</option>
              {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        </div>

        <div className="grid min-h-[560px] gap-4 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.4fr)]">
          <section aria-label="Inquiry list" className="overflow-hidden rounded-2xl border border-ink-subtle bg-white">
            <div className="flex items-center justify-between border-b border-ink-subtle px-4 py-3.5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">Inquiries</h3>
              <span className="text-xs text-ink-muted">{visibleInquiries.length} shown</span>
            </div>
            <div className="max-h-[68vh] overflow-y-auto">
              {loading ? (
                <p className="p-6 text-sm text-ink-muted">Loading inquiries…</p>
              ) : visibleInquiries.length === 0 ? (
                <div className="flex min-h-56 flex-col items-center justify-center px-6 text-center">
                  <Inbox aria-hidden="true" className="mb-3 h-7 w-7 text-terracotta-accessible" />
                  <p className="font-medium">No inquiries found</p>
                  <p className="mt-1 text-sm text-ink-muted">New submissions will appear here.</p>
                </div>
              ) : (
                visibleInquiries.map((inquiry) => (
                  <button
                    key={inquiry.id}
                    type="button"
                    onClick={() => setSelectedId(inquiry.id)}
                    aria-pressed={selectedId === inquiry.id}
                    className={`block w-full border-b border-ink-subtle p-4 text-left transition last:border-b-0 hover:bg-paper ${selectedId === inquiry.id ? "bg-sand/70" : "bg-white"}`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{inquiry.full_name}</span>
                        <span className="mt-1 block truncate text-xs text-ink-muted">{inquiry.service_type}</span>
                      </span>
                      <span className={`shrink-0 rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-wide ${statusStyles[inquiry.status]}`}>
                        {statusOptions.find((status) => status.value === inquiry.status)?.label}
                      </span>
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-3 text-xs text-ink-muted">
                      <span className="truncate">{inquiry.phone}</span>
                      <span className="shrink-0">{formatDate(inquiry.created_at)}</span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </section>

          <section aria-label="Selected inquiry details" className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-7">
            {!selectedInquiry ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center text-center text-ink-muted">
                <Inbox aria-hidden="true" className="mb-3 h-8 w-8 text-terracotta-accessible" />
                <p className="font-medium text-espresso-ink">Select an inquiry</p>
                <p className="mt-1 text-sm">Contact details and project requirements will appear here.</p>
              </div>
            ) : (
              <div>
                <div className="flex flex-col gap-4 border-b border-ink-subtle pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">Project inquiry</p>
                    <h3 className="mt-2 font-serif text-3xl">{selectedInquiry.full_name}</h3>
                    <p className="mt-2 text-sm text-ink-muted">Received {formatDate(selectedInquiry.created_at)}</p>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Status</span>
                    <select
                      value={selectedInquiry.status}
                      disabled={updating}
                      onChange={(event) => void updateStatus(event.target.value as InquiryStatus)}
                      className="rounded-xl border border-ink-subtle bg-paper px-3 py-2.5 text-sm outline-none focus:border-terracotta-accessible disabled:opacity-60"
                    >
                      {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                    </select>
                  </label>
                </div>

                <div className="grid gap-3 py-5 sm:grid-cols-2">
                  <a href={`tel:${selectedInquiry.phone}`} className="flex items-center gap-3 rounded-xl border border-ink-subtle bg-paper p-3.5 text-sm transition hover:border-terracotta-accessible">
                    <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-terracotta-accessible" />
                    <span className="min-w-0 flex-1 truncate">{selectedInquiry.phone}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-muted" />
                  </a>
                  {selectedInquiry.email ? (
                    <a href={`mailto:${selectedInquiry.email}`} className="flex items-center gap-3 rounded-xl border border-ink-subtle bg-paper p-3.5 text-sm transition hover:border-terracotta-accessible">
                      <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-terracotta-accessible" />
                      <span className="min-w-0 flex-1 truncate">{selectedInquiry.email}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-ink-muted" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-ink-subtle bg-paper p-3.5 text-sm text-ink-muted">
                      <Mail aria-hidden="true" className="h-4 w-4" />Email not provided
                    </div>
                  )}
                </div>

                <dl className="grid gap-4 border-y border-ink-subtle py-5 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Service required</dt>
                    <dd className="mt-1.5 text-sm font-medium">{selectedInquiry.service_type}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Estimated budget</dt>
                    <dd className="mt-1.5 text-sm font-medium">{selectedInquiry.budget || "Not specified"}</dd>
                  </div>
                </dl>

                <div className="pt-5">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Project description</h4>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-espresso-ink">{selectedInquiry.project_details}</p>
                </div>
              </div>
            )}
          </section>
        </div>
        <p className="mt-5 text-xs text-ink-muted">Showing up to 200 most recent inquiries.</p>
      </div>
    </main>
  );
}
