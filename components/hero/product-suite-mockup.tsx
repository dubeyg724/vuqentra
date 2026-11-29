"use client";

import React, { useState } from "react";
import {
  Building2,
  CreditCard,
  Globe,
  Layers,
  Lock,
  ShoppingBag,
  Wrench,
} from "lucide-react";

type ShowcaseTab = "kielder" | "wordpress" | "ecommerce";

export function ProductSuiteMockup() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("kielder");

  return (
    <div className="w-full hp-card rounded-2xl shadow-lg overflow-hidden">
      {/* Showcase Chrome Bar (#F8F4EC Paper Tint) */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-paper border-b border-ink-subtle text-xs text-ink-muted select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-espresso-ink opacity-20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-espresso-ink opacity-20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-espresso-ink opacity-20 inline-block" />
          <span className="ml-2 font-mono text-[10px] tracking-wider text-ink-muted hidden sm:inline">
            vuqentra-showcase
          </span>
        </div>

        {/* Address Bar */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-md border border-ink-subtle text-[11px] font-mono text-espresso-ink">
          <Lock className="w-3 h-3 text-terracotta-accessible" />
          <span>
            {activeTab === "kielder"
              ? "kielder-os.concept/overview"
              : activeTab === "wordpress"
              ? "northfield-press.concept/cms"
              : "maison-store.concept/checkout"}
          </span>
        </div>

        <span className="px-2.5 py-0.5 rounded-full bg-sand border border-ink-subtle text-ink-muted text-[10px] font-mono hidden sm:inline-block">
          Sample UI
        </span>
      </div>

      {/* Interactive Tab Row (#F5EFE6 Warm Sand) */}
      <div className="px-4 sm:px-6 py-3 bg-sand border-b border-ink-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase text-terracotta-accessible block">
            Product &amp; Platform Preview
          </span>
          <div className="font-serif text-base sm:text-lg font-medium text-espresso-ink">
            {activeTab === "kielder"
              ? "Kielder OS — Custom SaaS Console"
              : activeTab === "wordpress"
              ? "WordPress & WooCommerce Editorial"
              : "Custom Ecommerce Storefront"}
          </div>
        </div>

        <div
          className="inline-flex items-center bg-paper p-1 rounded-lg border border-ink-subtle self-start sm:self-auto text-xs"
          role="tablist"
          aria-label="Product showcase views"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "kielder"}
            onClick={() => setActiveTab("kielder")}
            className={`px-3 py-1.5 font-mono text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === "kielder"
                ? "bg-terracotta-accessible text-white shadow-xs"
                : "text-espresso-ink hover-terracotta"
            }`}
          >
            Kielder OS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "wordpress"}
            onClick={() => setActiveTab("wordpress")}
            className={`px-3 py-1.5 font-mono text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === "wordpress"
                ? "bg-terracotta-accessible text-white shadow-xs"
                : "text-espresso-ink hover-terracotta"
            }`}
          >
            WordPress
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "ecommerce"}
            onClick={() => setActiveTab("ecommerce")}
            className={`px-3 py-1.5 font-mono text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
              activeTab === "ecommerce"
                ? "bg-terracotta-accessible text-white shadow-xs"
                : "text-espresso-ink hover-terracotta"
            }`}
          >
            Ecommerce
          </button>
        </div>
      </div>

      {/* Showcase Viewer Canvas (White #FFFFFF) */}
      <div className="p-4 sm:p-6 bg-white space-y-4">
        {/* Tab 1: Kielder OS (Espresso Ink Card Visual + Terracotta & Darker Terracotta Accents) */}
        {activeTab === "kielder" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-espresso-ink text-ivory p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-terracotta-accent">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Kielder OS &bull; Workspace</span>
                </div>
                <div className="font-serif text-lg sm:text-xl text-ivory">
                  Unified Operations &amp; Tenant Console
                </div>
                <p className="text-xs text-dark-body">
                  Role-based workflows, automated billing schedules, and task queues.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1.5 rounded-full bg-terracotta-accessible text-white font-mono text-[10px] font-semibold uppercase tracking-wider">
                  Active Queue
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                  <Building2 className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Workspaces</span>
                </div>
                <div className="font-serif text-lg font-medium text-espresso-ink">24</div>
                <div className="text-[10px] font-mono text-terracotta-accessible mt-0.5">
                  Multi-tenant
                </div>
              </div>

              <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                  <CreditCard className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Invoices</span>
                </div>
                <div className="font-serif text-lg font-medium text-espresso-ink">Automated</div>
                <div className="text-[10px] font-mono text-terracotta-accessible mt-0.5">
                  Scheduled runs
                </div>
              </div>

              <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                  <Wrench className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Requests</span>
                </div>
                <div className="font-serif text-lg font-medium text-espresso-ink">12 Open</div>
                <div className="text-[10px] font-mono text-terracotta-accessible mt-0.5">
                  Triaged
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-ink-subtle bg-white overflow-hidden text-xs">
              <div className="px-3.5 py-2 bg-paper border-b border-ink-subtle flex justify-between items-center text-[10px] font-mono uppercase text-ink-muted">
                <span>Operations Stream</span>
                <span>Sample Records</span>
              </div>
              <div className="px-3.5">
                <div className="flex items-center justify-between py-2.5 gap-2 border-b border-ink-subtle">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-terracotta-accent shrink-0" />
                    <span className="font-medium text-espresso-ink">
                      Unit 402 — Lease renewal prepared for review
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-sand text-terracotta-accessible text-[10px] font-mono shrink-0">
                    Pending Sign
                  </span>
                </div>
                <div className="flex items-center justify-between py-2.5 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-espresso-ink shrink-0" />
                    <span className="font-medium text-espresso-ink">
                      North Wing — Scheduled inspection checklist
                    </span>
                  </div>
                  <span className="text-[10px] text-ink-muted font-mono shrink-0">
                    Assigned
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: WordPress & WooCommerce */}
        {activeTab === "wordpress" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-paper border border-ink-subtle p-4 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-terracotta-accessible">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Custom Gutenberg &amp; WooCommerce</span>
                </div>
                <div className="font-serif text-lg text-espresso-ink">
                  Editorial Publishing &amp; Product Catalog
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-espresso-ink text-ivory font-mono text-[10px] uppercase tracking-wider shrink-0">
                Block CMS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-paper border border-ink-subtle space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  Custom Theme Blocks
                </div>
                <div className="font-serif text-base text-espresso-ink">
                  Modular Landing &amp; Product Layouts
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Clean block editor patterns so internal teams publish pages without touching code.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-paper border border-ink-subtle space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  WooCommerce Extensions
                </div>
                <div className="font-serif text-base text-espresso-ink">
                  Custom Pricing, Filters &amp; Sync
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Bespoke checkout rules, shipping connectors, and clean inventory synchronization.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Ecommerce Experience */}
        {activeTab === "ecommerce" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-paper border border-ink-subtle p-4 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-terracotta-accessible">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Direct-to-Customer Storefront</span>
                </div>
                <div className="font-serif text-lg text-espresso-ink">
                  Fast Product Discovery &amp; Single-Page Checkout
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-terracotta-accessible text-white font-mono text-[10px] uppercase tracking-wider shrink-0">
                Storefront
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { name: "Stoneware Vessel", price: "$68", tag: "In Stock" },
                { name: "Linen Table Runner", price: "$54", tag: "In Stock" },
                { name: "Brass Taper Holder", price: "$42", tag: "Low Stock" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="p-3 rounded-xl bg-paper border border-ink-subtle space-y-1.5"
                >
                  <div className="h-12 rounded-lg bg-sand border border-ink-subtle" />
                  <div className="font-serif text-xs font-medium text-espresso-ink truncate">
                    {item.name}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-espresso-ink font-semibold">{item.price}</span>
                    <span className="text-terracotta-accessible">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visible Illustrative Concept Disclaimer */}
        <div className="pt-3 border-t border-ink-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>Illustrative concept &mdash; sample data</span>
          <span className="text-espresso-ink">Interactive interface preview</span>
        </div>
      </div>
    </div>
  );
}
