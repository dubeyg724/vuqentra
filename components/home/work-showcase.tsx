"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

type WorkFilter = "all" | "concept" | "experience";

interface ShowcaseWorkItem {
  id: string;
  kind: "concept" | "experience";
  kindLabel: string;
  category: string;
  title: string;
  description: string;
  previewUrl: string;
  techStack: string[];
  href: string;
  linkLabel: string;
  previewVariant: "dining" | "commerce" | "saas" | "strategybugs" | "quickit";
}

const WORK_ITEMS: ShowcaseWorkItem[] = [
  {
    id: "aura-trattoria",
    kind: "concept",
    kindLabel: "Illustrative Concept",
    category: "Hospitality Website",
    title: "Aura Trattoria & Dining",
    description:
      "Commission-free reservation experience with seasonal tasting menus and direct table slot selection.",
    previewUrl: "auratrattoria.concept/reserve",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "/work/restaurant-hospitality-website",
    linkLabel: "Inspect concept",
    previewVariant: "dining",
  },
  {
    id: "strategybugs",
    kind: "experience",
    kindLabel: "Relevant Team Experience",
    category: "Studio Management SaaS",
    title: "StrategyBugs",
    description:
      "Multi-tenant studio operations platform supporting resource scheduling, timesheets, and Xero payroll workflows.",
    previewUrl: "strategybugs.experience/schedule",
    techStack: ["Node.js", "React", "PostgreSQL", "Xero API"],
    href: "/#contact",
    linkLabel: "Discuss similar system",
    previewVariant: "strategybugs",
  },
  {
    id: "maison-terracotta",
    kind: "concept",
    kindLabel: "Illustrative Concept",
    category: "Direct-to-Consumer Ecommerce",
    title: "Maison Terracotta",
    description:
      "Editorial product storefront designed for clean variant discovery, cart drawer speed, and direct checkout.",
    previewUrl: "maisonterracotta.concept/shop",
    techStack: ["WooCommerce", "Next.js", "Stripe"],
    href: "/work/artisan-ecommerce-store",
    linkLabel: "Inspect concept",
    previewVariant: "commerce",
  },
  {
    id: "quickit",
    kind: "experience",
    kindLabel: "Relevant Team Experience",
    category: "Business Application",
    title: "Quickit",
    description:
      "Internal task execution and team productivity web application engineered for fast daily operational workflows.",
    previewUrl: "quickit.experience/tasks",
    techStack: ["React", "TypeScript", "REST APIs"],
    href: "/#contact",
    linkLabel: "Discuss similar app",
    previewVariant: "quickit",
  },
  {
    id: "strata-saas",
    kind: "concept",
    kindLabel: "Illustrative Concept",
    category: "Multi-Tenant SaaS Platform",
    title: "Strata SaaS Operations",
    description:
      "Role-based workspace console with tenant isolation, automated invoicing rules, and operational audit feeds.",
    previewUrl: "strata-ops.concept/console",
    techStack: ["Next.js", "PostgreSQL", "RBAC"],
    href: "/work/saas-management-platform",
    linkLabel: "Inspect concept",
    previewVariant: "saas",
  },
];

function WorkMiniPreview({ variant }: { variant: ShowcaseWorkItem["previewVariant"] }) {
  if (variant === "dining") {
    return (
      <div className="rounded-xl bg-white border border-ink-subtle p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-terracotta-accessible font-semibold uppercase tracking-wider">
            <UtensilsCrossed className="w-3 h-3" />
            Table Reservations
          </span>
          <span className="px-2 py-0.5 rounded-full bg-sand text-espresso-ink">Direct</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
          <div className="p-2 rounded-lg bg-paper border border-ink-subtle text-center">
            <div className="text-ink-muted">Date</div>
            <div className="text-espresso-ink font-semibold mt-0.5">Fri 19:30</div>
          </div>
          <div className="p-2 rounded-lg bg-paper border border-ink-subtle text-center">
            <div className="text-ink-muted">Guests</div>
            <div className="text-espresso-ink font-semibold mt-0.5">4 Seated</div>
          </div>
          <div className="p-2 rounded-lg bg-terracotta-accessible text-white text-center flex items-center justify-center font-semibold">
            Confirm
          </div>
        </div>
      </div>
    );
  }

  if (variant === "strategybugs") {
    return (
      <div className="rounded-xl bg-espresso-ink text-ivory p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-terracotta-accent font-semibold uppercase tracking-wider">
            <Calendar className="w-3 h-3" />
            Resource &amp; Payroll Sync
          </span>
          <span className="px-2 py-0.5 rounded-full bg-terracotta-accessible text-white">
            Xero Ready
          </span>
        </div>
        <div className="space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg dark-editorial-card">
            <span className="text-ivory">Weekly Timesheets</span>
            <span className="font-mono text-[10px] text-terracotta-accent">Verified</span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg dark-editorial-card">
            <span className="text-ivory">Studio Roster Allocation</span>
            <span className="font-mono text-[10px] text-dark-body">Multi-tenant</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "commerce") {
    return (
      <div className="rounded-xl bg-white border border-ink-subtle p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-terracotta-accessible font-semibold uppercase tracking-wider">
            <ShoppingBag className="w-3 h-3" />
            Catalog &amp; Cart
          </span>
          <span className="px-2 py-0.5 rounded-full bg-sand text-espresso-ink">Storefront</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle">
            <div className="font-serif text-espresso-ink">Ceramic Vase</div>
            <div className="font-mono text-[10px] text-terracotta-accessible mt-0.5">$74.00</div>
          </div>
          <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle flex flex-col justify-between">
            <span className="font-mono text-[10px] text-ink-muted">1-Page Bag</span>
            <span className="font-mono text-[10px] font-semibold text-espresso-ink">
              Checkout &rarr;
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "quickit") {
    return (
      <div className="rounded-xl bg-white border border-ink-subtle p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-terracotta-accessible font-semibold uppercase tracking-wider">
            <ClipboardList className="w-3 h-3" />
            Daily Operations Queue
          </span>
          <span className="px-2 py-0.5 rounded-full bg-espresso-ink text-ivory">REST API</span>
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-paper border border-ink-subtle">
            <span className="inline-flex items-center gap-1.5 text-espresso-ink">
              <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-accessible" />
              Dispatch morning checklist
            </span>
            <span className="font-mono text-[10px] text-ink-muted">Done</span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-paper border border-ink-subtle">
            <span className="text-espresso-ink">Inventory reconciliation</span>
            <span className="font-mono text-[10px] text-terracotta-accessible">Active</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-espresso-ink text-ivory p-3.5 space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-terracotta-accent font-semibold uppercase tracking-wider">
          <Layers className="w-3 h-3" />
          Tenant Console
        </span>
        <span className="px-2 py-0.5 rounded-full bg-terracotta-accessible text-white">RBAC</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-lg dark-editorial-card">
          <div className="font-mono text-[10px] text-dark-muted">Workspaces</div>
          <div className="font-serif text-sm text-ivory mt-0.5">Isolated</div>
        </div>
        <div className="p-2 rounded-lg dark-editorial-card">
          <div className="font-mono text-[10px] text-dark-muted">Audit Trail</div>
          <div className="font-serif text-sm text-ivory mt-0.5">Immutable</div>
        </div>
      </div>
    </div>
  );
}

export function HomeWorkShowcase() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const visibleItems = WORK_ITEMS.filter((item) =>
    filter === "all" ? true : item.kind === filter,
  );

  return (
    <section
      id="work"
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-ivory border-t border-ink-subtle select-none"
    >
      <Container size="wide">
        {/* Section Header + Honest Distinction */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="mb-10 sm:mb-12 pb-8 border-b border-ink-subtle flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-accessible">
                Work &amp; Engineering Experience
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-espresso-ink leading-[1.12]">
              Illustrative concepts and{" "}
              <span className="italic text-terracotta-accent">real engineering background.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              We label every item clearly: <strong className="text-espresso-ink font-medium">Illustrative Concepts</strong> demonstrate interface design and architecture built by Vuqentra, while <strong className="text-espresso-ink font-medium">Relevant Team Experience</strong> highlights software systems our engineers have worked on.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div
              className="inline-flex items-center rounded-full bg-paper border border-ink-subtle p-1"
              role="tablist"
              aria-label="Filter work showcase"
            >
              {[
                { id: "all" as const, label: "All" },
                { id: "concept" as const, label: "Illustrative Concepts" },
                { id: "experience" as const, label: "Relevant Experience" },
              ].map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      isSelected ? "text-white" : "text-espresso-ink hover-terracotta"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "workFilterActiveTab"}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-terracotta-accessible"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-espresso-outline font-mono text-xs font-semibold uppercase tracking-wider no-underline shrink-0"
            >
              <span>Full portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Filtered Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: editorialEase }}
                className="group hp-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover-border-terracotta hover:shadow-md"
              >
                <div className="space-y-4">
                  {/* Clear Distinction Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        item.kind === "concept"
                          ? "bg-sand text-terracotta-accessible border border-ink-subtle"
                          : "bg-espresso-ink text-ivory"
                      }`}
                    >
                      {item.kindLabel}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted truncate">
                      {item.category}
                    </span>
                  </div>

                  {/* Paper Showcase Chrome + Interactive UI Preview */}
                  <div className="rounded-2xl bg-paper border border-ink-subtle p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 px-1">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-espresso-ink opacity-25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-espresso-ink opacity-25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta-accent opacity-75" />
                      </div>
                      <span className="font-mono text-[10px] text-ink-muted truncate">
                        {item.previewUrl}
                      </span>
                    </div>

                    <WorkMiniPreview variant={item.previewVariant} />

                    <div className="flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                      <span>
                        {item.kind === "concept"
                          ? "Illustrative concept UI"
                          : "Representative UI preview"}
                      </span>
                      <span>Sample data</span>
                    </div>
                  </div>

                  {/* Copy */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-normal text-espresso-ink group-hover-terracotta transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-ink-subtle space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full bg-paper border border-ink-subtle font-mono text-[10px] text-espresso-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-accessible hover-text-espresso transition-colors no-underline"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
