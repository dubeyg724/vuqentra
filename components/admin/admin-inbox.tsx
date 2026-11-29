"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Inbox,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Shield,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { AdminTeamPanel, type CurrentAdminInfo } from "@/components/admin/admin-team-panel";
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

function getReferenceId(id: string) {
  return `VQ-${id.slice(0, 8).toUpperCase()}`;
}

function buildWhatsAppReplyUrl(inquiry: ProjectInquiryRow) {
  const digits = inquiry.phone.replace(/\D/g, "");
  if (!digits) return null;
  const text = `Hi ${inquiry.full_name}, thanks for reaching out to Vuqentra regarding ${inquiry.service_type} (Ref: ${getReferenceId(inquiry.id)}).`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

interface AdminInboxProps {
  currentUser: CurrentAdminInfo;
}

export function AdminInbox({ currentUser }: AdminInboxProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"inquiries" | "team">("inquiries");
  const [inquiries, setInquiries] = useState<ProjectInquiryRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | "ref" | null>(null);

  const handleUnauthorized = useCallback(() => {
    router.replace("/admin/login");
  }, [router]);

  const fetchInquiries = useCallback(async () => {
    const response = await fetch("/api/admin/inquiries", { cache: "no-store" });
    if (response.status === 401) {
      handleUnauthorized();
      return null;
    }
    const result = (await response.json()) as {
      inquiries?: ProjectInquiryRow[];
      message?: string;
    };
    if (!response.ok) {
      throw new Error(result.message ?? "Unable to load inquiries.");
    }
    return result.inquiries ?? [];
  }, [handleUnauthorized]);

  useEffect(() => {
    let cancelled = false;
    fetchInquiries()
      .then((nextInquiries) => {
        if (cancelled || !nextInquiries) return;
        setInquiries(nextInquiries);
        setSelectedId((current) => current ?? nextInquiries[0]?.id ?? null);
      })
      .catch((loadError: unknown) => {
        if (cancelled) return;
        setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [fetchInquiries]);

  async function handleRefresh() {
    if (refreshing || loading) return;
    setRefreshing(true);
    setError("");
    try {
      const nextInquiries = await fetchInquiries();
      if (!nextInquiries) return;
      setInquiries(nextInquiries);
      setSelectedId((current) =>
        current && nextInquiries.some((item) => item.id === current)
          ? current
          : (nextInquiries[0]?.id ?? null),
      );
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries.");
    } finally {
      setRefreshing(false);
    }
  }

  const visibleInquiries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return inquiries.filter((inquiry) => {
      const matchesStatus = statusFilter === "all" || inquiry.status === statusFilter;
      const searchContent = [
        getReferenceId(inquiry.id),
        inquiry.full_name,
        inquiry.phone,
        inquiry.email ?? "",
        inquiry.service_type,
        inquiry.project_details,
      ]
        .join(" ")
        .toLowerCase();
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
        handleUnauthorized();
        return;
      }
      if (!response.ok || !result.inquiry) {
        throw new Error(result.message ?? "Unable to update inquiry status.");
      }
      const updatedInquiry = result.inquiry;
      setInquiries((current) =>
        current.map((inquiry) => (inquiry.id === updatedInquiry.id ? updatedInquiry : inquiry)),
      );
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update inquiry.");
    } finally {
      setUpdating(false);
    }
  }

  async function deleteSelectedInquiry(id: string) {
    if (deleting) return;
    setDeleting(true);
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

      setInquiries((current) => {
        const remaining = current.filter((item) => item.id !== id);
        setSelectedId((prevSelected) =>
          prevSelected === id ? (remaining[0]?.id ?? null) : prevSelected,
        );
        return remaining;
      });
      setConfirmDeleteId(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete inquiry.");
    } finally {
      setDeleting(false);
    }
  }

  async function copyText(field: "phone" | "email" | "ref", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" }).catch(() => undefined);
    router.replace("/admin/login");
    router.refresh();
  }

  const whatsAppHref = selectedInquiry ? buildWhatsAppReplyUrl(selectedInquiry) : null;
  const selectedRefId = selectedInquiry ? getReferenceId(selectedInquiry.id) : "";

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
            <nav aria-label="Admin sections" className="flex rounded-full border border-ink-subtle bg-paper p-1">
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
        {activeTab === "team" ? (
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
                onClick={() => void handleRefresh()}
                disabled={refreshing || loading}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-ink-subtle bg-white px-4 py-2.5 text-sm transition hover:border-terracotta-accessible disabled:opacity-50"
              >
                <RefreshCw aria-hidden="true" className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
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

            <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {statusOptions.map((option) => {
                const count = inquiries.filter((inquiry) => inquiry.status === option.value).length;
                const activeFilter = statusFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setStatusFilter((current) =>
                        current === option.value ? "all" : option.value,
                      )
                    }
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
                    <p className="mt-2 font-serif text-3xl">{loading ? "—" : count}</p>
                  </button>
                );
              })}
            </section>

            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
              <label className="relative min-w-0 flex-1">
                <Search
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                />
                <span className="sr-only">Search inquiries</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search reference ID, name, email, service, or message"
                  className="w-full rounded-xl border border-ink-subtle bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-terracotta-accessible"
                />
              </label>
              <label>
                <span className="sr-only">Filter by status</span>
                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value as InquiryStatus | "all")
                  }
                  className="w-full rounded-xl border border-ink-subtle bg-white px-4 py-3 text-sm outline-none focus:border-terracotta-accessible sm:min-w-44"
                >
                  <option value="all">All statuses</option>
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid min-h-[560px] gap-4 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.4fr)]">
              <section
                aria-label="Inquiry list"
                className="overflow-hidden rounded-2xl border border-ink-subtle bg-white"
              >
                <div className="flex items-center justify-between border-b border-ink-subtle px-4 py-3.5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Inquiries
                  </h3>
                  <span className="text-xs text-ink-muted">{visibleInquiries.length} shown</span>
                </div>
                <div className="max-h-[68vh] overflow-y-auto">
                  {loading ? (
                    <p className="p-6 text-sm text-ink-muted">Loading inquiries…</p>
                  ) : visibleInquiries.length === 0 ? (
                    <div className="flex min-h-56 flex-col items-center justify-center px-6 text-center">
                      <Inbox
                        aria-hidden="true"
                        className="mb-3 h-7 w-7 text-terracotta-accessible"
                      />
                      <p className="font-medium">No inquiries found</p>
                      <p className="mt-1 text-sm text-ink-muted">
                        New submissions will appear here.
                      </p>
                    </div>
                  ) : (
                    visibleInquiries.map((inquiry) => (
                      <button
                        key={inquiry.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(inquiry.id);
                          setConfirmDeleteId(null);
                        }}
                        aria-pressed={selectedId === inquiry.id}
                        className={`block w-full border-b border-ink-subtle p-4 text-left transition last:border-b-0 hover:bg-paper ${
                          selectedId === inquiry.id ? "bg-sand/70" : "bg-white"
                        }`}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className="min-w-0">
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-terracotta-accessible">
                              {getReferenceId(inquiry.id)}
                            </span>
                            <span className="mt-0.5 block truncate font-medium">
                              {inquiry.full_name}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-ink-muted">
                              {inquiry.service_type}
                            </span>
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-wide ${
                              statusStyles[inquiry.status]
                            }`}
                          >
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

              <section
                aria-label="Selected inquiry details"
                className="rounded-2xl border border-ink-subtle bg-white p-5 sm:p-7"
              >
                {!selectedInquiry ? (
                  <div className="flex h-full min-h-64 flex-col items-center justify-center text-center text-ink-muted">
                    <Inbox
                      aria-hidden="true"
                      className="mb-3 h-8 w-8 text-terracotta-accessible"
                    />
                    <p className="font-medium text-espresso-ink">Select an inquiry</p>
                    <p className="mt-1 text-sm">
                      Contact details and project requirements will appear here.
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-col gap-4 border-b border-ink-subtle pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">
                            Project inquiry
                          </p>
                          <button
                            type="button"
                            onClick={() => void copyText("ref", selectedRefId)}
                            className="inline-flex items-center gap-1 rounded-full border border-ink-subtle bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold text-espresso-ink transition hover:border-terracotta-accessible"
                          >
                            {selectedRefId}
                            {copiedField === "ref" ? (
                              <Check aria-hidden="true" className="h-3 w-3 text-terracotta-accessible" />
                            ) : (
                              <Copy aria-hidden="true" className="h-3 w-3 text-ink-muted" />
                            )}
                          </button>
                        </div>
                        <h3 className="mt-2 font-serif text-3xl">{selectedInquiry.full_name}</h3>
                        <p className="mt-2 text-sm text-ink-muted">
                          Received {formatDate(selectedInquiry.created_at)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-end gap-2.5">
                        <label className="block">
                          <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                            Status
                          </span>
                          <select
                            value={selectedInquiry.status}
                            disabled={updating}
                            onChange={(event) =>
                              void updateStatus(event.target.value as InquiryStatus)
                            }
                            className="rounded-xl border border-ink-subtle bg-paper px-3 py-2.5 text-sm outline-none focus:border-terracotta-accessible disabled:opacity-60"
                          >
                            {statusOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </label>

                        {confirmDeleteId === selectedInquiry.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={deleting}
                              onClick={() => void deleteSelectedInquiry(selectedInquiry.id)}
                              className="rounded-xl bg-terracotta-accessible px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-60"
                            >
                              {deleting ? "Deleting…" : "Confirm delete"}
                            </button>
                            <button
                              type="button"
                              disabled={deleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-xl border border-ink-subtle px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(selectedInquiry.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-ink-subtle px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-accessible transition hover:border-terracotta-accessible"
                          >
                            <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Direct contact & quick actions */}
                    <div className="grid gap-3 py-5 sm:grid-cols-2">
                      <div className="flex items-center gap-2 rounded-xl border border-ink-subtle bg-paper p-2.5">
                        <a
                          href={`tel:${selectedInquiry.phone}`}
                          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-sm transition hover:text-terracotta-accessible"
                        >
                          <Phone
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-terracotta-accessible"
                          />
                          <span className="min-w-0 flex-1 truncate">{selectedInquiry.phone}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => void copyText("phone", selectedInquiry.phone)}
                          aria-label="Copy phone number"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-ink-subtle bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition hover:text-espresso-ink"
                        >
                          {copiedField === "phone" ? (
                            <>
                              <Check aria-hidden="true" className="h-3 w-3 text-terracotta-accessible" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      {selectedInquiry.email ? (
                        <div className="flex items-center gap-2 rounded-xl border border-ink-subtle bg-paper p-2.5">
                          <a
                            href={`mailto:${selectedInquiry.email}`}
                            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-sm transition hover:text-terracotta-accessible"
                          >
                            <Mail
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-terracotta-accessible"
                            />
                            <span className="min-w-0 flex-1 truncate">{selectedInquiry.email}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => void copyText("email", selectedInquiry.email!)}
                            aria-label="Copy email address"
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-ink-subtle bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition hover:text-espresso-ink"
                          >
                            {copiedField === "email" ? (
                              <>
                                <Check aria-hidden="true" className="h-3 w-3 text-terracotta-accessible" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy aria-hidden="true" className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-ink-subtle bg-paper p-3.5 text-sm text-ink-muted">
                          <Mail aria-hidden="true" className="h-4 w-4" />
                          Email not provided
                        </div>
                      )}
                    </div>

                    {whatsAppHref && (
                      <div className="pb-5">
                        <a
                          href={whatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-terracotta-accessible px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-95"
                        >
                          <MessageCircle aria-hidden="true" className="h-4 w-4" />
                          Reply on WhatsApp
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}

                    <dl className="grid gap-4 border-y border-ink-subtle py-5 sm:grid-cols-2">
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                          Service required
                        </dt>
                        <dd className="mt-1.5 text-sm font-medium">
                          {selectedInquiry.service_type}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                          Estimated budget
                        </dt>
                        <dd className="mt-1.5 text-sm font-medium">
                          {selectedInquiry.budget || "Not specified"}
                        </dd>
                      </div>
                    </dl>

                    <div className="pt-5">
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                        Project description
                      </h4>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-espresso-ink">
                        {selectedInquiry.project_details}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>
            <p className="mt-5 text-xs text-ink-muted">
              Showing up to 200 most recent inquiries.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
