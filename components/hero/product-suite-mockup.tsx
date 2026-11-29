"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Globe,
  Layers,
  Lock,
  ShoppingBag,
  Wrench,
} from "lucide-react";

type ShowcaseTab = "kielder" | "wordpress" | "ecommerce";

const TAB_CONFIG: { id: ShowcaseTab; label: string; url: string; title: string }[] = [
  {
    id: "kielder",
    label: "Custom SaaS",
    url: "kielder-os.concept/overview",
    title: "Kielder OS — Multi-Tenant Operations",
  },
  {
    id: "wordpress",
    label: "WordPress",
    url: "northfield-press.concept/cms",
    title: "WordPress & WooCommerce Editorial",
  },
  {
    id: "ecommerce",
    label: "Ecommerce",
    url: "maison-store.concept/checkout",
    title: "Direct-to-Consumer Storefront",
  },
];

export function ProductSuiteMockup() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("kielder");
  const shouldReduceMotion = useReducedMotion();
  const activeConfig = TAB_CONFIG.find((t) => t.id === activeTab) ?? TAB_CONFIG[0];

  return (
    <div className="w-full hp-card rounded-2xl sm:rounded-3xl shadow-[0_24px_55px_-16px_rgba(26,23,21,0.12)] overflow-hidden">
      {/* Showcase Chrome Bar (#F8F4EC Paper Tint) */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-paper border-b border-ink-subtle text-xs text-ink-muted select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-espresso-ink opacity-20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-espresso-ink opacity-20 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-terracotta-accent opacity-80 inline-block" />
          <span className="ml-2 font-mono text-[10px] tracking-wider text-ink-muted hidden sm:inline">
            vuqentra-studio
          </span>
        </div>

        {/* Address Bar */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-md border border-ink-subtle text-[11px] font-mono text-espresso-ink min-w-0">
          <Lock className="w-3 h-3 text-terracotta-accessible shrink-0" />
          <span className="truncate">{activeConfig.url}</span>
        </div>

        <span className="px-2.5 py-0.5 rounded-full bg-sand border border-ink-subtle text-ink-muted text-[10px] font-mono hidden sm:inline-block shrink-0">
          Sample UI
        </span>
      </div>

      {/* Interactive Tab Row (#F5EFE6 Warm Sand) */}
      <div className="px-4 sm:px-6 py-3.5 bg-sand border-b border-ink-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase text-terracotta-accessible block">
            Interactive Interface Preview
          </span>
          <div className="font-serif text-base sm:text-lg font-medium text-espresso-ink">
            {activeConfig.title}
          </div>
        </div>

        <div
          className="inline-flex items-center bg-paper p-1 rounded-xl border border-ink-subtle self-start sm:self-auto text-xs"
          role="tablist"
          aria-label="Product showcase views"
        >
          {TAB_CONFIG.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3 py-1.5 font-mono text-[11px] font-medium rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24] ${
                  isSelected ? "text-white" : "text-espresso-ink hover-terracotta"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : "heroShowcaseActiveTab"}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-terracotta-accessible shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Showcase Viewer Canvas (White #FFFFFF) */}
      <div className="p-4 sm:p-6 bg-white space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === "kielder" && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-espresso-ink text-ivory p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-terracotta-accent">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Kielder OS &bull; Workspace</span>
                    </div>
                    <div className="font-serif text-lg sm:text-xl text-ivory">
                      Unified Operations &amp; Tenant Console
                    </div>
                    <p className="text-xs text-dark-body">
                      Role-based workflows, automated billing runs, and maintenance triage.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-3 py-1.5 rounded-full bg-terracotta-accessible text-white font-mono text-[10px] font-semibold uppercase tracking-wider">
                      Active Queue
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                      <Building2 className="w-3.5 h-3.5 text-terracotta-accessible shrink-0" />
                      <span className="truncate">Workspaces</span>
                    </div>
                    <div className="font-serif text-lg font-medium text-espresso-ink">24</div>
                    <div className="text-[10px] font-mono text-terracotta-accessible mt-0.5">
                      Multi-tenant
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                      <CreditCard className="w-3.5 h-3.5 text-terracotta-accessible shrink-0" />
                      <span className="truncate">Invoices</span>
                    </div>
                    <div className="font-serif text-lg font-medium text-espresso-ink">Automated</div>
                    <div className="text-[10px] font-mono text-terracotta-accessible mt-0.5">
                      Scheduled runs
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-paper border border-ink-subtle">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-ink-muted mb-1">
                      <Wrench className="w-3.5 h-3.5 text-terracotta-accessible shrink-0" />
                      <span className="truncate">Requests</span>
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
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-terracotta-accent shrink-0" />
                        <span className="font-medium text-espresso-ink truncate">
                          Unit 402 — Lease renewal prepared for review
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-sand text-terracotta-accessible text-[10px] font-mono shrink-0">
                        Pending Sign
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2.5 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-espresso-ink shrink-0" />
                        <span className="font-medium text-espresso-ink truncate">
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

            {activeTab === "wordpress" && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-paper border border-ink-subtle p-4 flex items-center justify-between gap-4">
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
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      <span>Custom Theme Blocks</span>
                      <span className="text-terracotta-accessible">Live Editor</span>
                    </div>
                    <div className="font-serif text-base text-espresso-ink">
                      Modular Landing &amp; Product Layouts
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      Clean block editor patterns so internal teams publish pages without touching code.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-paper border border-ink-subtle space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      <span>WooCommerce Extensions</span>
                      <span className="text-terracotta-accessible">Catalog Sync</span>
                    </div>
                    <div className="font-serif text-base text-espresso-ink">
                      Custom Pricing, Filters &amp; Sync
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      Bespoke checkout rules, shipping connectors, and clean inventory synchronization.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-ink-subtle bg-paper px-3.5 py-2.5 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-espresso-ink">
                    <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-accessible" />
                    Editorial blocks + WooCommerce tax &amp; shipping hooks configured
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted hidden sm:inline">
                    Ready to publish
                  </span>
                </div>
              </div>
            )}

            {activeTab === "ecommerce" && (
              <div className="space-y-4">
                <div className="rounded-2xl bg-paper border border-ink-subtle p-4 flex items-center justify-between gap-4">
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

                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {[
                    { name: "Stoneware Vessel", price: "$68", tag: "In Stock", shade: "bg-sand" },
                    { name: "Linen Runner", price: "$54", tag: "In Stock", shade: "bg-ivory" },
                    { name: "Brass Holder", price: "$42", tag: "Low Stock", shade: "bg-paper" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="p-3 rounded-xl bg-paper border border-ink-subtle space-y-2"
                    >
                      <div
                        className={`h-14 rounded-lg ${item.shade} border border-ink-subtle flex items-end p-2`}
                      >
                        <span className="w-6 h-1.5 rounded-full bg-terracotta-accent/60" />
                      </div>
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

                <div className="rounded-xl bg-espresso-ink text-ivory px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta-accent block">
                      Express Checkout
                    </span>
                    <span className="truncate block text-dark-body">
                      2 items &bull; Shipping &amp; tax calculated inline
                    </span>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-terracotta-accessible text-white font-mono text-[10px] font-semibold uppercase tracking-wider shrink-0">
                    $122.00
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Visible Illustrative Concept Disclaimer */}
        <div className="pt-3 border-t border-ink-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>Illustrative concept &mdash; sample data</span>
          <span className="text-espresso-ink">Interactive interface preview</span>
        </div>
      </div>
    </div>
  );
}
