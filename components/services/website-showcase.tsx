"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { WEBSITE_CATEGORIES, WebsiteCategory } from "@/data/services-data";
import { WebsitePreviewDispatcher } from "./website-mockups";

export function WebsiteShowcase() {
  const [activeModalCat, setActiveModalCat] = useState<WebsiteCategory | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="website-development"
      className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/40 border-t border-[#302B27]/10 relative overflow-hidden select-none"
    >
      <Container size="wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: editorialEase }}
          className="max-w-3xl mb-14 sm:mb-20 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
              WEBSITE DESIGN &amp; DEVELOPMENT
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            Websites That Make Your{" "}
            <span className="italic text-[#B96545]">Business Stand Out.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            Your website is often the first impression of your business. We design and
            develop responsive, modern websites that communicate your brand and help turn
            visitors into customers.
          </p>
        </motion.div>

        {/* 8 Categories Gallery Grid (4 columns on large screens, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
          {WEBSITE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : (idx % 4) * 0.08,
                ease: editorialEase,
              }}
              onClick={() => setActiveModalCat(cat)}
              className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-3xl bg-white border border-[#302B27]/10 hover:border-[#B96545]/40 hover:shadow-[0_20px_45px_-12px_rgba(48,43,39,0.08)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Visual Mockup Container */}
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#302B27]/8 group-hover:scale-[1.015] transition-transform duration-300">
                  <div className="absolute top-2.5 left-2.5 z-20 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs border border-[#302B27]/10 font-mono text-[10px] font-bold text-[#B96545]">
                    {cat.num}
                  </div>
                  <WebsitePreviewDispatcher type={cat.mockupType} />
                </div>

                {/* Category Title & Arrow */}
                <div className="flex items-start justify-between gap-2 pt-1">
                  <h3 className="font-serif text-lg font-medium text-[#302B27] group-hover:text-[#B96545] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <div className="w-7 h-7 rounded-full bg-[#FAF6F0] group-hover:bg-[#B96545] group-hover:text-white flex items-center justify-center text-[#302B27] transition-colors shrink-0 mt-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Category Description */}
                <p className="text-xs text-[#71645A] leading-relaxed line-clamp-3">
                  {cat.description}
                </p>
              </div>

              {/* Bottom Trigger Action */}
              <div className="pt-4 mt-4 border-t border-[#302B27]/6 flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#B96545] font-semibold group-hover:underline underline-offset-4">
                  Explore Service &rarr;
                </span>
                <span className="text-[#71645A]">Conceptual preview</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Deep Service Specification Modal */}
      <AnimatePresence>
        {activeModalCat && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-category-title"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.95,
                y: shouldReduceMotion ? 0 : 16,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: shouldReduceMotion ? 1 : 0.95,
                y: shouldReduceMotion ? 0 : 16,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-[#302B27]/15 shadow-2xl p-6 sm:p-10 text-[#302B27]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalCat(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#E8DCCB]/60 text-[#302B27] hover:bg-[#B96545] hover:text-white transition-colors cursor-pointer"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="border-b border-[#302B27]/10 pb-6 mb-6 pr-10">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#B96545] tracking-wider uppercase mb-2">
                  <span>CATEGORY {activeModalCat.num}</span>
                  <span>&bull;</span>
                  <span className="text-[#71645A]">{activeModalCat.tagline}</span>
                </div>
                <h3
                  id="modal-category-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#302B27]"
                >
                  {activeModalCat.title}
                </h3>
                <p className="mt-3 text-sm text-[#71645A] leading-relaxed">
                  {activeModalCat.description}
                </p>
              </div>

              {/* Preview In Modal */}
              <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#302B27]/10 mb-6">
                <WebsitePreviewDispatcher type={activeModalCat.mockupType} />
              </div>

              {/* Deliverables & Technology Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#302B27]/10">
                <div className="space-y-3">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#302B27]">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2 text-xs text-[#71645A]">
                    {activeModalCat.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 bg-[#FAF6F0] p-5 rounded-2xl border border-[#302B27]/8">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#302B27]">
                    Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalCat.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-[#302B27]/10 text-xs font-mono text-[#302B27]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#71645A] leading-relaxed pt-1">
                    Bespoke implementation tailored to your exact operational workflows.
                  </p>
                </div>
              </div>

              {/* Bottom Action Trigger */}
              <div className="mt-8 pt-6 border-t border-[#302B27]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#71645A]">
                  Planning a {activeModalCat.title.toLowerCase()}?
                </span>
                <Link
                  href="/#contact"
                  onClick={() => setActiveModalCat(null)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B96545] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm no-underline"
                >
                  <span>Inquire About This Service</span>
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
