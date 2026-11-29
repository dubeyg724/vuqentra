"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { INTERACTIVE_DEMOS } from "@/data/solutions-data";
import {
  PropertyManagementMockup,
  PosOperationsMockup,
  SaasPlatformMockup,
} from "@/components/solutions/category-mockups";
import { EcommerceIndustryMockup, ProfessionalServicesMockup } from "@/components/solutions/industry-mockups";

export function InteractiveSolutionsDemo() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("business");
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const activeCategory =
    INTERACTIVE_DEMOS.find((cat) => cat.id === activeCategoryId) || INTERACTIVE_DEMOS[0];

  function renderMockup(id: string) {
    switch (id) {
      case "business":
        return <ProfessionalServicesMockup />;
      case "pos":
        return <PosOperationsMockup />;
      case "property":
        return <PropertyManagementMockup />;
      case "ecommerce":
        return <EcommerceIndustryMockup />;
      case "saas":
        return <SaasPlatformMockup />;
      default:
        return <ProfessionalServicesMockup />;
    }
  }

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-[#FAF7F2] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                INTERACTIVE PLATFORM STAGE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Explore How Our Systems{" "}
              <span className="italic font-serif text-[#B96545]">Function in Practice.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              Select a solution category below to inspect its operational architecture, live metrics, and
              real-time interface design.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
            {INTERACTIVE_DEMOS.map((demo) => {
              const isActive = demo.id === activeCategoryId;
              return (
                <button
                  key={demo.id}
                  onClick={() => setActiveCategoryId(demo.id)}
                  className={`shrink-0 px-5 py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "bg-[#302B27] text-[#F5F0E8] shadow-md shadow-[#302B27]/10"
                      : "bg-[#FFFFFF] text-[#71645A] border border-[#302B27]/10 hover:border-[#302B27]/25 hover:text-[#302B27]"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? "bg-[#D5A98C]" : "bg-[#B96545]/40"
                    }`}
                  />
                  <span>{demo.name}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Stage Canvas */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
                transition={{ duration: 0.45, ease: editorialEase }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Visual Mockup (7 cols) */}
                <div className="lg:col-span-7 h-[400px] sm:h-[450px] md:h-[500px]">
                  {renderMockup(activeCategory.id)}
                </div>

                {/* Right Column: System Breakdown & Telemetry (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Category Pill */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#302B27]/8">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#B96545] font-semibold">
                      {activeCategory.tagline}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71645A]">
                      <Sparkles className="w-3.5 h-3.5 text-[#B96545]" />
                      Live Architecture
                    </span>
                  </div>

                  {/* Headline & Description */}
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-serif text-[#302B27] font-semibold leading-tight">
                      {activeCategory.headline}
                    </h3>
                    <p className="text-sm text-[#71645A] leading-relaxed">
                      {activeCategory.description}
                    </p>
                  </div>

                  {/* 3 Metric Pills */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {activeCategory.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#302B27]/8 text-center"
                      >
                        <span className="text-[10px] uppercase font-mono text-[#71645A] block">
                          {m.label}
                        </span>
                        <span className="text-lg font-serif font-bold text-[#873F30] block mt-0.5">
                          {m.value}
                        </span>
                        <span className="text-[10px] text-[#B96545] font-medium block">
                          {m.detail}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Feature Highlights */}
                  <div className="space-y-2 pt-2 border-t border-[#302B27]/8">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#71645A] font-semibold block">
                      Engineered Features
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeCategory.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#302B27]">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#B96545]/15 text-[#873F30] flex items-center justify-center shrink-0">
                            <Check className="w-2 h-2" />
                          </span>
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <Link
                      href={`/#contact?service=${encodeURIComponent(activeCategory.name)}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#302B27] text-[#F5F0E8] text-xs sm:text-sm font-medium hover:bg-[#873F30] transition-colors group"
                    >
                      <span>Discuss {activeCategory.name} System</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D5A98C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
