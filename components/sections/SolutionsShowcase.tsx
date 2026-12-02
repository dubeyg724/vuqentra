"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Layers,
  ShoppingBag,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { SOLUTION_CATEGORIES, SolutionCategory } from "@/data/solution-categories";
import { CategoryVisual } from "@/components/solutions/category-mockups";

interface SelectedShowcaseCard {
  num: string;
  categoryLabel: string;
  title: string;
  description: string;
  serviceHref: string;
  serviceLinkLabel: string;
  modalCategory: SolutionCategory;
  kind: "kielder" | "wordpress" | "ecommerce";
}

export function SolutionsShowcase() {
  const [activeModalCat, setActiveModalCat] = useState<SolutionCategory | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeModalCat) {
        setActiveModalCat(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalCat]);

  useEffect(() => {
    if (activeModalCat) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModalCat]);

  const showcaseCards: SelectedShowcaseCard[] = [
    {
      num: "01",
      categoryLabel: "Custom Software & SaaS",
      title: "Kielder OS",
      description:
        "A multi-tenant operations console for property portfolios, role permissions, automated billing runs, and maintenance tracking.",
      serviceHref: "/services#services",
      serviceLinkLabel: "Explore Custom SaaS",
      modalCategory: SOLUTION_CATEGORIES[2],
      kind: "kielder",
    },
    {
      num: "02",
      categoryLabel: "WordPress & WooCommerce",
      title: "Northfield Editorial & Store",
      description:
        "A custom block-based WordPress site paired with WooCommerce catalog filtering, editorial landing pages, and easy team publishing.",
      serviceHref: "/services#website-development",
      serviceLinkLabel: "Explore WordPress & WooCommerce",
      modalCategory: SOLUTION_CATEGORIES[4],
      kind: "wordpress",
    },
    {
      num: "03",
      categoryLabel: "Ecommerce Experience",
      title: "Maison Terracotta",
      description:
        "A fast direct-to-consumer storefront with clean product discovery, variant selection, and a single-page checkout flow.",
      serviceHref: "/services#service-ecommerce",
      serviceLinkLabel: "Explore E-commerce Services",
      modalCategory: SOLUTION_CATEGORIES[1],
      kind: "ecommerce",
    },
  ];

  return (
    <section
      id="work"
      className="py-24 sm:py-28 lg:py-32 bg-ivory border-t border-ink-subtle relative select-none"
    >
      <span id="expertise" className="sr-only">
        Selected Solutions
      </span>

      <Container size="wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-14 pb-8 border-b border-ink-subtle gap-6"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-terracotta-accessible font-semibold">
                SELECTED WORK &amp; CONCEPTS
              </span>
              <span className="w-8 h-px bg-terracotta-accent" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-ink font-normal leading-[1.14] tracking-tight">
              Balanced digital systems across{" "}
              <span className="italic text-terracotta-accent">software, web, and commerce.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center lg:items-end gap-5 max-w-lg">
            <p className="text-sm text-ink-muted leading-relaxed font-normal">
              Representative interface concepts designed by Vuqentra to illustrate architecture and user flow.
            </p>

            <Link
              href="/work"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-espresso-outline font-mono text-xs font-semibold tracking-wider uppercase shrink-0 no-underline hover:-translate-y-0.5"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Balanced 3-Column Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {showcaseCards.map((card, idx) => (
            <motion.article
              key={card.num}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: editorialEase,
              }}
              className="hp-card rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="space-y-5">
                {/* Card Top Meta */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-accessible">
                    {card.num} &bull; {card.categoryLabel}
                  </span>
                </div>

                {/* Distinct Mini Visual Frame */}
                <div className="rounded-2xl bg-paper border border-ink-subtle p-4 space-y-3">
                  {card.kind === "kielder" && (
                    <div className="rounded-xl bg-espresso-ink text-ivory p-4 space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="inline-flex items-center gap-1.5 text-terracotta-accent uppercase tracking-wider font-semibold">
                          <Layers className="w-3.5 h-3.5" />
                          Kielder OS
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-terracotta-accessible text-white">
                          Multi-Tenant
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-left">
                        <div className="p-2.5 rounded-lg dark-editorial-card">
                          <div className="text-[10px] font-mono text-dark-muted">Tenants</div>
                          <div className="font-serif text-base text-ivory mt-0.5">29 Sample</div>
                        </div>
                        <div className="p-2.5 rounded-lg dark-editorial-card">
                          <div className="text-[10px] font-mono text-dark-muted">Billing Cycle</div>
                          <div className="font-serif text-base text-ivory mt-0.5">Scheduled</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] font-mono text-dark-muted">
                          RBAC &amp; Audit Stream
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-terracotta-accessible text-white font-mono text-[10px] font-semibold">
                          Console
                        </span>
                      </div>
                    </div>
                  )}

                  {card.kind === "wordpress" && (
                    <div className="rounded-xl bg-white border border-ink-subtle p-4 space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="inline-flex items-center gap-1.5 text-terracotta-accessible uppercase tracking-wider font-semibold">
                          <Globe className="w-3.5 h-3.5" />
                          WP + WooCommerce
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-sand text-espresso-ink">
                          Block Editor
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle flex items-center justify-between text-xs">
                          <span className="font-serif text-espresso-ink">Editorial Feature Block</span>
                          <span className="font-mono text-[10px] text-terracotta-accessible">Published</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle flex items-center justify-between text-xs">
                          <span className="font-serif text-espresso-ink">Catalog Sync Module</span>
                          <span className="font-mono text-[10px] text-ink-muted">48 SKUs</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {card.kind === "ecommerce" && (
                    <div className="rounded-xl bg-white border border-ink-subtle p-4 space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="inline-flex items-center gap-1.5 text-terracotta-accessible uppercase tracking-wider font-semibold">
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Storefront UI
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-sand text-espresso-ink">
                          Checkout
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle">
                          <div className="text-[10px] font-mono text-ink-muted">Catalog Item</div>
                          <div className="font-serif text-sm text-espresso-ink mt-0.5">Terracotta Jar</div>
                          <div className="font-mono text-[10px] text-terracotta-accessible mt-1">$68.00</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-paper border border-ink-subtle flex flex-col justify-between">
                          <div className="text-[10px] font-mono text-ink-muted">Cart Summary</div>
                          <div className="px-2 py-1 rounded bg-terracotta-accessible text-white text-center font-mono text-[10px] font-semibold">
                            Checkout
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Required Visible Label Next to Each Fictional Visual & Sample Metrics */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted pt-0.5">
                    <span>Illustrative concept &mdash; sample data</span>
                  </div>
                </div>

                {/* Title & Short Description */}
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-medium text-espresso-ink">
                    {card.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Card Links */}
              <div className="pt-6 mt-6 border-t border-ink-subtle flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={card.serviceHref}
                  className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-terracotta-accessible hover-text-espresso transition-colors no-underline"
                >
                  <span>{card.serviceLinkLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => setActiveModalCat(card.modalCategory)}
                  className="text-xs font-mono text-ink-muted hover-text-espresso underline underline-offset-4 cursor-pointer"
                >
                  Inspect Concept
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>

      {/* Concept Architecture Modal */}
      <AnimatePresence>
        {activeModalCat && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-solution-title"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 14,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.96,
                y: shouldReduceMotion ? 0 : 14,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-ink-subtle shadow-2xl p-6 sm:p-10 text-espresso-ink"
            >
              <button
                type="button"
                onClick={() => setActiveModalCat(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-sand text-espresso-ink hover-bg-terracotta transition-colors cursor-pointer"
                aria-label="Close solution details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="border-b border-ink-subtle pb-6 mb-8 pr-10">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-terracotta-accessible tracking-wider uppercase mb-2">
                  <span>CATEGORY {activeModalCat.num}</span>
                  <span>&bull;</span>
                  <span>{activeModalCat.tagline}</span>
                </div>
                <h3
                  id="modal-solution-title"
                  className="font-serif text-3xl sm:text-4xl font-normal text-espresso-ink"
                >
                  {activeModalCat.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
                  {activeModalCat.description}
                </p>
              </div>

              <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-sand border border-ink-subtle p-3 sm:p-5 mb-8 relative">
                <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-white border border-ink-subtle font-mono text-[10px] text-ink-muted shadow-xs">
                  Illustrative concept &mdash; sample data
                </div>
                <CategoryVisual visualType={activeModalCat.visualType} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-ink-subtle">
                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-espresso-ink">
                    Core Capabilities
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-ink-muted">
                    {activeModalCat.capabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-terracotta-accessible shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 bg-sand p-5 sm:p-6 rounded-2xl border border-ink-subtle">
                  <div>
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-espresso-ink mb-2">
                      Key Deliverables
                    </div>
                    <ul className="space-y-1.5 text-xs text-espresso-ink">
                      {activeModalCat.deliverables.map((deliv) => (
                        <li key={deliv} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-terracotta-accent" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2">
                      Technology Foundation:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeModalCat.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-white border border-ink-subtle text-[11px] font-mono text-espresso-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-ink-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-mono text-ink-muted">
                  Have a similar platform requirement?
                </span>
                <Link
                  href="#contact"
                  onClick={() => setActiveModalCat(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-sm no-underline hover:-translate-y-0.5"
                >
                  <span>Discuss a project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
