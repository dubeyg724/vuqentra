"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
  X,
} from "lucide-react";
import type { InquiryStatus, ProjectInquiryRow } from "@/types/inquiry";

const statusOptions: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "in_progress", label: "In progress" },
  { value: "closed", label: "Closed" },
];

export function getInquiryReferenceId(id: string) {
  return `VQ-${id.slice(0, 8).toUpperCase()}`;
}

export function buildWhatsAppReplyUrl(inquiry: ProjectInquiryRow) {
  const digits = inquiry.phone.replace(/\D/g, "");
  if (!digits) return null;
  const text = `Hi ${inquiry.full_name}, thanks for reaching out to Vuqentra regarding ${inquiry.service_type} (Ref: ${getInquiryReferenceId(inquiry.id)}).`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

interface InquiryDetailDrawerProps {
  inquiry: ProjectInquiryRow | null;
  hasPrev: boolean;
  hasNext: boolean;
  updating: boolean;
  deleting: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onUpdateStatus: (id: string, status: InquiryStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function InquiryDetailDrawer({
  inquiry,
  hasPrev,
  hasNext,
  updating,
  deleting,
  onClose,
  onPrev,
  onNext,
  onUpdateStatus,
  onDelete,
}: InquiryDetailDrawerProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [copiedField, setCopiedField] = useState<"phone" | "email" | "ref" | null>(null);

  useEffect(() => {
    if (!inquiry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inquiry, onClose]);

  if (!inquiry) return null;

  const refId = getInquiryReferenceId(inquiry.id);
  const whatsAppHref = buildWhatsAppReplyUrl(inquiry);

  async function copyText(field: "phone" | "email" | "ref", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard may be unavailable in restricted browser contexts
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso-ink/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Inquiry ${refId} details`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="flex h-full w-full max-w-2xl flex-col border-l border-ink-subtle bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-ink-subtle bg-paper px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">
              Project inquiry
            </span>
            <button
              type="button"
              onClick={() => void copyText("ref", refId)}
              className="inline-flex items-center gap-1 rounded-full border border-ink-subtle bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-espresso-ink transition hover:border-terracotta-accessible"
            >
              {refId}
              {copiedField === "ref" ? (
                <Check aria-hidden="true" className="h-3 w-3 text-terracotta-accessible" />
              ) : (
                <Copy aria-hidden="true" className="h-3 w-3 text-ink-muted" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => {
                setConfirmDelete(false);
                onPrev();
              }}
              aria-label="Previous inquiry"
              className="rounded-full border border-ink-subtle bg-white p-1.5 text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => {
                setConfirmDelete(false);
                onNext();
              }}
              aria-label="Next inquiry"
              className="rounded-full border border-ink-subtle bg-white p-1.5 text-espresso-ink transition hover:border-terracotta-accessible disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="ml-1 rounded-full border border-ink-subtle bg-white p-1.5 text-ink-muted transition hover:border-terracotta-accessible hover:text-espresso-ink"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-ink-subtle pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-serif text-3xl text-espresso-ink">{inquiry.full_name}</h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Received {formatDateTime(inquiry.created_at)}
              </p>
            </div>

            <div className="flex flex-wrap items-end gap-2.5">
              <label className="block">
                <span className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Status
                </span>
                <select
                  value={inquiry.status}
                  disabled={updating}
                  onChange={(event) =>
                    void onUpdateStatus(inquiry.id, event.target.value as InquiryStatus)
                  }
                  className="rounded-xl border border-ink-subtle bg-paper px-3 py-2 text-sm outline-none focus:border-terracotta-accessible disabled:opacity-60"
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              {confirmDelete ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => void onDelete(inquiry.id)}
                    className="rounded-xl bg-terracotta-accessible px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:opacity-60"
                  >
                    {deleting ? "Deleting…" : "Confirm delete"}
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-xl border border-ink-subtle px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ink-subtle px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-accessible transition hover:border-terracotta-accessible"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  Delete
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 py-5 sm:grid-cols-2">
            <div className="flex items-center gap-2 rounded-xl border border-ink-subtle bg-paper p-2.5">
              <a
                href={`tel:${inquiry.phone}`}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-sm transition hover:text-terracotta-accessible"
              >
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-terracotta-accessible" />
                <span className="min-w-0 flex-1 truncate">{inquiry.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => void copyText("phone", inquiry.phone)}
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

            {inquiry.email ? (
              <div className="flex items-center gap-2 rounded-xl border border-ink-subtle bg-paper p-2.5">
                <a
                  href={`mailto:${inquiry.email}`}
                  className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg p-1 text-sm transition hover:text-terracotta-accessible"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-terracotta-accessible" />
                  <span className="min-w-0 flex-1 truncate">{inquiry.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copyText("email", inquiry.email!)}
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
              <dd className="mt-1.5 text-sm font-medium">{inquiry.service_type}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                Estimated budget
              </dt>
              <dd className="mt-1.5 text-sm font-medium">
                {inquiry.budget || "Not specified"}
              </dd>
            </div>
          </dl>

          <div className="pt-5">
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              Project description
            </h4>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-espresso-ink">
              {inquiry.project_details}
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
