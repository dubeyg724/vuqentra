import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SERVICE_OFFERINGS, ServicePreviewKind } from "./services-data";

function ServiceSchematic({ kind }: { kind: ServicePreviewKind }) {
  return (
    <div className="rounded-xl bg-[#F8F4EC] border border-[rgba(26,23,21,0.12)] overflow-hidden">
      {/* Minimal browser/interface frame */}
      <div className="px-3.5 py-2.5 bg-white border-b border-[rgba(26,23,21,0.08)] flex items-center justify-between">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#1A1715]/15" />
          <span className="w-2 h-2 rounded-full bg-[#1A1715]/15" />
          <span className="w-2 h-2 rounded-full bg-[#C85A32]" />
        </div>
        <span className="text-[10px] font-sans font-medium px-2.5 py-0.5 rounded-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] text-[#5C544D]">
          Illustrative UI preview
        </span>
      </div>

      <div className="p-4 sm:p-5 bg-white/75 min-h-[196px] flex flex-col justify-between gap-4">
        {kind === "custom-software" && (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B34A24]">
                  Operations Workspace
                </div>
                <div className="text-xs font-semibold text-[#1A1715]">
                  Role-based workflow queue
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#F5EFE6] text-[10px] font-medium text-[#1A1715]">
                Team Portal
              </span>
            </div>
            <div className="space-y-2">
              {[
                { label: "Request #104 — Vendor approval", status: "Approved" },
                { label: "Dispatch batch — Warehouse B", status: "In progress" },
                { label: "Monthly reconciliation export", status: "Scheduled" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] text-[11px]"
                >
                  <span className="text-[#1A1715] truncate">{row.label}</span>
                  <span className="shrink-0 text-[10px] font-medium text-[#B34A24]">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {kind === "saas" && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: "Workspaces", v: "Multi-tenant" },
                { k: "Billing", v: "Plans & seats" },
                { k: "Access", v: "Admin / User" },
              ].map((box) => (
                <div
                  key={box.k}
                  className="p-2.5 rounded-lg bg-white border border-[rgba(26,23,21,0.08)]"
                >
                  <div className="text-[10px] text-[#5C544D]">{box.k}</div>
                  <div className="text-[11px] font-semibold text-[#1A1715] mt-0.5">
                    {box.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 rounded-lg bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)] space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#1A1715]">Tenant onboarding flow</span>
                <span className="text-[#B34A24] font-semibold">Live state</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                <div className="h-2 rounded-full bg-[#C85A32]" />
                <div className="h-2 rounded-full bg-[#C85A32]" />
                <div className="h-2 rounded-full bg-[#C85A32]/40" />
                <div className="h-2 rounded-full bg-[#1A1715]/10" />
              </div>
            </div>
          </>
        )}

        {kind === "wordpress" && (
          <>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#1A1715]">Editorial Block Editor</span>
              <span className="px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[10px] text-[#5C544D]">
                Reusable Blocks
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-8 space-y-2 p-3 rounded-lg bg-white border border-[rgba(26,23,21,0.08)]">
                <div className="h-2.5 w-2/3 rounded bg-[#1A1715]/15" />
                <div className="h-2 w-full rounded bg-[#1A1715]/10" />
                <div className="h-10 rounded-md bg-[#F5EFE6] border border-[rgba(26,23,21,0.06)] flex items-center px-2.5 text-[10px] text-[#5C544D]">
                  Structured landing block
                </div>
              </div>
              <div className="col-span-4 space-y-1.5 p-2.5 rounded-lg bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)]">
                <div className="text-[10px] font-semibold text-[#1A1715]">SEO & Speed</div>
                <div className="text-[10px] text-[#5C544D]">Clean markup</div>
                <div className="text-[10px] text-[#B34A24] font-medium">Ready to publish</div>
              </div>
            </div>
          </>
        )}

        {kind === "ecommerce" && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {["Variant A", "Variant B", "Variant C"].map((item, idx) => (
                <div
                  key={item}
                  className="p-2.5 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] space-y-1.5"
                >
                  <div
                    className={`h-11 rounded-md ${
                      idx === 0
                        ? "bg-[#F5EFE6]"
                        : idx === 1
                        ? "bg-[#F8F4EC]"
                        : "bg-[#F5EFE6]/70"
                    }`}
                  />
                  <div className="text-[10px] font-medium text-[#1A1715]">{item}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#1A1715] text-[#FBF8F3] text-[11px]">
              <span>Express Checkout &amp; Order Sync</span>
              <span className="text-[#D5A98C] font-medium">Step 2 of 2</span>
            </div>
          </>
        )}

        {kind === "integrations" && (
          <div className="my-auto space-y-3">
            <div className="grid grid-cols-3 gap-2 items-center text-center">
              <div className="p-2.5 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] text-[11px] font-medium text-[#1A1715]">
                Store / App
              </div>
              <div className="p-2 rounded-lg bg-[#F5EFE6] border border-[#C85A32]/30 text-[10px] font-semibold text-[#B34A24]">
                Webhook Sync
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] text-[11px] font-medium text-[#1A1715]">
                Accounts &amp; Alerts
              </div>
            </div>
            <div className="px-3 py-2 rounded-lg bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)] flex items-center justify-between text-[11px]">
              <span className="text-[#5C544D]">Automated handoffs with retry logs</span>
              <span className="text-[#B34A24] font-semibold">Verified</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ServicesShowcaseList() {
  return (
    <div className="divide-y divide-[rgba(26,23,21,0.08)]">
      {SERVICE_OFFERINGS.map((service, index) => {
        const isSandBand = index % 2 === 1;
        const flipPreviewLeft = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`scroll-mt-28 below-fold-section py-12 sm:py-16 ${
              isSandBand ? "bg-[#F5EFE6]" : "bg-[#FBF8F3]"
            }`}
          >
            <Container size="wide">
              <Reveal>
                <div className="rounded-2xl bg-white border border-[rgba(26,23,21,0.12)] shadow-[0_14px_34px_-18px_rgba(26,23,21,0.12)] p-6 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Copy & Deliverables — ALWAYS first on mobile */}
                    <div
                      className={`lg:col-span-6 space-y-5 order-1 ${
                        flipPreviewLeft ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
                          {service.num} &middot; Service
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1715] tracking-tight">
                          {service.title}
                        </h2>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C544D]">
                          {service.summary}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1715]">
                          What you get
                        </div>
                        <ul className="space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#1A1715]"
                            >
                              <span className="mt-0.5 w-4 h-4 rounded-full bg-[#F5EFE6] border border-[#C85A32]/30 text-[#C85A32] flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {service.productNote && (
                        <p className="text-xs text-[#5C544D] bg-[#F8F4EC] border border-[rgba(26,23,21,0.08)] rounded-lg px-3.5 py-2.5 leading-relaxed">
                          {service.productNote}
                        </p>
                      )}

                      <div className="pt-1">
                        <Link
                          href={`/contact?service=${encodeURIComponent(service.serviceOption)}`}
                          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline"
                        >
                          <span>Discuss {service.title}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Visual Preview — ALWAYS second on mobile */}
                    <div
                      className={`lg:col-span-6 order-2 ${
                        flipPreviewLeft ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <ServiceSchematic kind={service.previewKind} />
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
