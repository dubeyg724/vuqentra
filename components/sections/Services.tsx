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
  title: string;
  tagline: string;
  summary: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const services: ServiceItem[] = [
  {
    num: "01",
    title: "Custom Software & SaaS",
    tagline: "Bespoke web applications, SaaS platforms, and multi-tenant architectures.",
    summary: "Tailored full-stack platforms and subscription products built for reliability and scale.",
    description:
      "We design and build bespoke software systems, commercial SaaS products, and internal tools tailored to complex operational workflows. From multi-tenant schema isolation and automated subscription billing to granular permissions and resilient APIs.",
    deliverables: [
      "Custom Web Applications & Portals",
      "Multi-Tenant Database & Schema Isolation",
      "Subscription Billing & Tier Provisioning",
      "Role-Based Access Control (RBAC) & APIs",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Tailwind CSS"],
    icon: Code2,
  },
  {
    num: "02",
    title: "WordPress & WooCommerce",
    tagline: "Custom themes, bespoke extensions, and high-performance WooCommerce.",
    summary: "Tailored WordPress websites, WooCommerce stores, and custom plugin integrations.",
    description:
      "We develop custom WordPress and WooCommerce solutions built to match your brand and operational requirements. From bespoke themes and custom plugin development to speed optimization, security hardening, and headless or hybrid setups.",
    deliverables: [
      "Bespoke WordPress Themes & Block Templates",
      "Custom WooCommerce Storefronts & Checkout",
      "Tailored Plugin Development & API Connectors",
      "Performance Optimization & Security Hardening",
    ],
    techStack: ["WordPress", "WooCommerce", "PHP", "MySQL", "JavaScript / React", "Tailwind CSS"],
    icon: Globe,
  },
  {
    num: "03",
    title: "Ecommerce Websites & Integrations",
    tagline: "High-converting online stores, payment gateways, and inventory sync.",
    summary: "Fast, branded ecommerce experiences built to drive conversions and scale sales.",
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
  },
  {
    num: "04",
    title: "POS, Inventory & Business Systems",
    tagline: "Hardware-connected POS, inventory management, and operational software.",
    summary: "Integrated systems for billing, stock depletion, purchasing, and reporting.",
    description:
      "Specialized software tailored to demanding environments: retail and restaurant point-of-sale, barcode scanning, thermal printing, multi-location stock depletion, kitchen display systems, and centralized operational reporting.",
    deliverables: [
      "Touch-Optimized POS Terminals & Split Billing",
      "Real-Time Multi-Location Inventory Depletion",
      "Hardware Integration (Printers, Scanners, Cash Drawers)",
      "Operational Reporting & End-of-Day Reconciliation",
    ],
    techStack: ["React", "IndexedDB", "WebSockets", "Go / Node.js", "WebSerial / HID", "PostgreSQL"],
    icon: Store,
  },
  {
    num: "05",
    title: "Mobile Apps & Automation",
    tagline: "Cross-platform mobile apps and autonomous workflow automations.",
    summary: "Native-quality mobile applications and automated business workflows that eliminate manual friction.",
    description:
      "We build cross-platform mobile applications for iOS and Android, paired with intelligent background automations that replace error-prone spreadsheets, synchronize disparate tools, and keep operations running seamlessly.",
    deliverables: [
      "Cross-Platform iOS & Android Mobile Apps",
      "Offline Data Synchronization & Push Alerts",
      "Background Job Queues & Automated Data Sync",
      "Custom Webhook & ERP / CRM Middleware Pipelines",
    ],
    techStack: ["React Native", "TypeScript", "Python / FastAPI", "BullMQ / Redis", "Webhooks"],
    icon: Smartphone,
  },
];

export function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="services" className="py-24 sm:py-28 lg:py-32 bg-sand border-t border-ink-subtle relative overflow-hidden">
      <Container size="wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-8 border-b border-ink-subtle"
        >
          <div>
            <div className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accessible mb-3">
              CORE SERVICES
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-espresso-ink leading-tight">
              Services tailored to{" "}
              <span className="italic text-terracotta-accent">what your business runs on.</span>
            </h2>
          </div>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider uppercase text-terracotta-accessible hover-text-espresso transition-colors no-underline self-start md:self-end"
          >
            <span>Discuss a project</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Scannable 5-Category Comparison Grid (White Cards on Warm Sand) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
          {services.map((svc, idx) => {
            const isSelected = expandedIndex === idx;
            const Icon = svc.icon;
            return (
              <button
                key={svc.num}
                type="button"
                onClick={() => setExpandedIndex(idx)}
                aria-expanded={isSelected}
                className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between bg-white ${
                  isSelected
                    ? "border-terracotta-accessible shadow-md -translate-y-0.5"
                    : "border-ink-subtle hover-border-terracotta hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="font-mono text-xs font-semibold text-terracotta-accessible">
                      {svc.num}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        isSelected
                          ? "bg-terracotta-accessible text-white"
                          : "bg-paper text-espresso-ink"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-espresso-ink leading-snug">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                    {svc.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-ink-subtle flex items-center justify-between text-[11px] font-mono">
                  <span className={isSelected ? "text-terracotta-accessible font-semibold" : "text-ink-muted"}>
                    {isSelected ? "Viewing details" : "View details"}
                  </span>
                  {isSelected ? (
                    <Minus className="w-3.5 h-3.5 text-terracotta-accessible" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-ink-muted" />
                  )}
                </div>
              </button>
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
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                transition={{ duration: 0.25, ease: editorialEase }}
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
                            {svc.num} &bull; Service Details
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
