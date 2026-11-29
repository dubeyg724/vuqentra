"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import {
  Code2,
  Globe,
  ShoppingBag,
  Store,
  Smartphone,
  Plus,
  Minus,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface ServiceItem {
  num: string;
  businessNeed: string;
  title: string;
  summary: string;
  quickHighlights: string[];
  description: string;
  deliverables: string[];
  techStack: string[];
  icon: React.ComponentType<{ className?: string }>;
  wide?: boolean;
  tone: "espresso" | "paper" | "white";
}

const services: ServiceItem[] = [
  {
    num: "01",
    businessNeed: "Replace spreadsheets & scale operations",
    title: "Custom Software & SaaS",
    summary:
      "Tailored full-stack platforms, client portals, and multi-tenant subscription software built for daily reliability.",
    quickHighlights: ["Multi-tenant portals", "Role permissions", "Automated billing"],
    description:
      "We design and build bespoke software systems, commercial SaaS products, and internal tools tailored to complex operational workflows—from multi-tenant schema isolation and subscription billing to granular permissions and resilient APIs.",
    deliverables: [
      "Custom Web Applications & Portals",
      "Multi-Tenant Database & Schema Isolation",
      "Subscription Billing & Tier Provisioning",
      "Role-Based Access Control (RBAC) & APIs",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Tailwind CSS"],
    icon: Code2,
    wide: true,
    tone: "espresso",
  },
  {
    num: "02",
    businessNeed: "Publish pages & sell without dev bottlenecks",
    title: "WordPress & WooCommerce",
    summary:
      "Bespoke themes, block editor workflows, and high-performance WooCommerce stores tailored to your brand.",
    quickHighlights: ["Custom block themes", "Bespoke plugins", "Speed & security"],
    description:
      "We develop custom WordPress and WooCommerce solutions built around your brand and editorial workflow—from modular block themes and custom plugin connectors to speed optimization, security hardening, and hybrid setups.",
    deliverables: [
      "Bespoke WordPress Themes & Block Templates",
      "Custom WooCommerce Storefronts & Checkout",
      "Tailored Plugin Development & API Connectors",
      "Performance Optimization & Security Hardening",
    ],
    techStack: ["WordPress", "WooCommerce", "PHP", "MySQL", "JavaScript / React", "Tailwind CSS"],
    icon: Globe,
    wide: true,
    tone: "paper",
  },
  {
    num: "03",
    businessNeed: "Turn browsers into paying customers",
    title: "Ecommerce & Integrations",
    summary:
      "Fast, conversion-focused online stores with payment gateways, shipping tracking, and catalog sync.",
    quickHighlights: ["Fast checkout", "Gateway & shipping APIs"],
    description:
      "From custom storefronts to frictionless checkout flows, we build ecommerce experiences that turn visitors into customers. We integrate payment processors, accounting gateways, shipping providers, and bi-directional catalog sync.",
    deliverables: [
      "Custom Ecommerce Storefronts & Product Catalogs",
      "Payment Gateway Integrations (Stripe, PayPal, Local)",
      "Automated Shipping & Order Tracking Sync",
      "Checkout Flow & Conversion Rate Optimization",
    ],
    techStack: ["WooCommerce", "Next.js", "Stripe Connect", "GraphQL / REST APIs", "PostgreSQL"],
    icon: ShoppingBag,
    tone: "white",
  },
  {
    num: "04",
    businessNeed: "Unify counters, billing & multi-store stock",
    title: "POS, Inventory & Business Systems",
    summary:
      "Hardware-connected point of sale, stock depletion, kitchen displays, and centralized operational reporting.",
    quickHighlights: ["Touch POS", "Real-time inventory"],
    description:
      "Specialized software tailored to demanding retail and hospitality environments: touch point-of-sale, barcode scanning, thermal printing, multi-location stock depletion, kitchen display systems, and end-of-day reconciliation.",
    deliverables: [
      "Touch-Optimized POS Terminals & Split Billing",
      "Real-Time Multi-Location Inventory Depletion",
      "Hardware Integration (Printers, Scanners, Cash Drawers)",
      "Operational Reporting & End-of-Day Reconciliation",
    ],
    techStack: ["React", "IndexedDB", "WebSockets", "Go / Node.js", "WebSerial / HID", "PostgreSQL"],
    icon: Store,
    tone: "white",
  },
  {
    num: "05",
    businessNeed: "Equip mobile teams & eliminate manual sync",
    title: "Mobile Apps & Automation",
    summary:
      "Cross-platform iOS and Android apps paired with background automations that connect your tools.",
    quickHighlights: ["iOS & Android", "Webhook pipelines"],
    description:
      "We build cross-platform mobile applications for iOS and Android, paired with background automations that replace error-prone spreadsheets, synchronize disparate tools, and keep field and office operations aligned.",
    deliverables: [
      "Cross-Platform iOS & Android Mobile Apps",
      "Offline Data Synchronization & Push Alerts",
      "Background Job Queues & Automated Data Sync",
      "Custom Webhook & ERP / CRM Middleware Pipelines",
    ],
    techStack: ["React Native", "TypeScript", "Python / FastAPI", "BullMQ / Redis", "Webhooks"],
    icon: Smartphone,
    tone: "paper",
  },
];

export function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id="services"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-32 bg-sand border-t border-ink-subtle relative overflow-hidden"
    >
      <Container size="wide">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-8 border-b border-ink-subtle"
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accessible">
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span>Core Services</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso-ink leading-tight">
              Services tailored to{" "}
              <span className="italic text-terracotta-accent">what your business runs on.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Every service starts from an operational need—select any capability below to inspect deliverables and stack details.
            </p>
          </div>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider uppercase text-terracotta-accessible hover-text-espresso transition-colors no-underline self-start md:self-end shrink-0"
          >
            <span>Discuss a project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Varied 6-Column Editorial Bento Grid (2 Featured + 3 Standard Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 mb-8">
          {services.map((svc, idx) => {
            const isSelected = expandedIndex === idx;
            const Icon = svc.icon;
            const spanClass = svc.wide
              ? "lg:col-span-3"
              : idx === 4
                ? "md:col-span-2 lg:col-span-2"
                : "lg:col-span-2";

            const isEspressoCard = svc.tone === "espresso" && isSelected;
            const surfaceClass = isEspressoCard
              ? "bg-espresso-ink text-ivory border-espresso-ink shadow-md"
              : svc.tone === "paper"
                ? isSelected
                  ? "bg-white text-espresso-ink border-terracotta-accessible shadow-md"
                  : "bg-paper text-espresso-ink border-ink-subtle hover-border-terracotta"
                : isSelected
                  ? "bg-white text-espresso-ink border-terracotta-accessible shadow-md"
                  : "bg-white text-espresso-ink border-ink-subtle hover-border-terracotta";

            return (
              <motion.button
                key={svc.num}
                type="button"
                onClick={() => setExpandedIndex(idx)}
                aria-expanded={isSelected}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: editorialEase,
                }}
                className={`${spanClass} text-left p-5 sm:p-6 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24] ${
                  shouldReduceMotion ? "" : "hover:-translate-y-0.5"
                } ${surfaceClass}`}
              >
                <div className="space-y-4">
                  {/* Top Row: Number, Business Need Tag & Icon */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <span
                        className={`font-mono text-xs font-semibold block ${
                          isEspressoCard ? "text-terracotta-accent" : "text-terracotta-accessible"
                        }`}
                      >
                        {svc.num}
                      </span>
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full font-mono text-[10px] tracking-wide ${
                          isEspressoCard
                            ? "dark-editorial-pill"
                            : "bg-sand border border-ink-subtle text-espresso-ink"
                        }`}
                      >
                        Need: {svc.businessNeed}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? "bg-terracotta-accessible text-white"
                          : "bg-white border border-ink-subtle text-espresso-ink"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div>
                    <h3
                      className={`font-serif ${
                        svc.wide ? "text-2xl" : "text-xl"
                      } font-normal leading-snug`}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        isEspressoCard ? "text-dark-body" : "text-ink-muted"
                      }`}
                    >
                      {svc.summary}
                    </p>
                  </div>

                  {/* Quick Capability Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {svc.quickHighlights.map((highlight) => (
                      <span
                        key={highlight}
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] ${
                          isEspressoCard
                            ? "bg-white/10 text-ivory border border-white/15"
                            : "bg-paper border border-ink-subtle text-espresso-ink"
                        }`}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-5 pt-3.5 border-t flex items-center justify-between text-[11px] font-mono ${
                    isEspressoCard ? "border-dark-hairline" : "border-ink-subtle"
                  }`}
                >
                  <span
                    className={
                      isEspressoCard
                        ? "text-terracotta-accent font-semibold"
                        : isSelected
                          ? "text-terracotta-accessible font-semibold"
                          : "text-ink-muted"
                    }
                  >
                    {isSelected ? "Viewing details" : "Inspect deliverables"}
                  </span>
                  {isSelected ? (
                    <Minus
                      className={`w-3.5 h-3.5 ${
                        isEspressoCard ? "text-terracotta-accent" : "text-terracotta-accessible"
                      }`}
                    />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-ink-muted" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Category Expanded Detail Panel */}
        <AnimatePresence mode="wait">
          {expandedIndex !== null && (() => {
            const svc = services[expandedIndex];
            const Icon = svc.icon;
            return (
              <motion.div
                key={`detail-${svc.num}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: editorialEase }}
                className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-ink-subtle shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-paper border border-ink-subtle text-terracotta-accessible flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-terracotta-accessible">
                            {svc.num} &bull; {svc.businessNeed}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-serif font-medium text-espresso-ink">
                            {svc.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleAccordion(expandedIndex)}
                        className="px-3 py-1.5 rounded-full bg-paper border border-ink-subtle text-[11px] font-mono uppercase tracking-wider text-ink-muted hover-text-espresso cursor-pointer"
                      >
                        Close
                      </button>
                    </div>

                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="pt-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2.5">
                        Technologies &amp; Platforms
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {svc.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-paper border border-ink-subtle text-xs font-mono text-espresso-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-paper p-6 rounded-2xl border border-ink-subtle flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono font-semibold uppercase tracking-wider text-espresso-ink mb-4">
                        What We Build
                      </div>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-espresso-ink">
                        {svc.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-terracotta-accessible shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-ink-subtle flex items-center justify-between gap-4">
                      <Link
                        href="/services"
                        className="text-xs font-mono text-ink-muted hover-text-espresso underline underline-offset-4 no-underline"
                      >
                        All service details
                      </Link>
                      <Link
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider uppercase text-terracotta-accessible hover-text-espresso transition-colors no-underline"
                      >
                        <span>Discuss a project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </Container>
    </section>
  );
}
