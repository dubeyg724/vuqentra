"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { INDUSTRIES_SERVED } from "@/data/solutions-data";
import { IndustryMockupRenderer } from "./industry-mockups";

export function IndustriesSection() {
  const [activeIndustryId, setActiveIndustryId] = useState<string>(INDUSTRIES_SERVED[0].id);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const activeIndustry =
    INDUSTRIES_SERVED.find((ind) => ind.id === activeIndustryId) || INDUSTRIES_SERVED[0];

  return (
    <section id="industries" className="py-20 md:py-28 lg:py-36 bg-[#FAF7F2] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                TAILORED TO YOUR INDUSTRY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Software Solutions Engineered for{" "}
              <span className="italic font-serif text-[#B96545]">Real-World Industry Workflows.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              Every industry operates with distinct challenges, compliance demands and daily operations. We build
              specialized platforms aligned with how your market works.
            </p>
          </div>

          {/* Industry Selector Tabs Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {INDUSTRIES_SERVED.map((ind) => {
              const isActive = ind.id === activeIndustryId;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustryId(ind.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "bg-[#302B27] text-[#F5F0E8] shadow-md shadow-[#302B27]/10"
                      : "bg-[#FFFFFF] text-[#71645A] border border-[#302B27]/10 hover:border-[#302B27]/25 hover:text-[#302B27]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#D5A98C]" : "text-[#B96545]"
                    }`}
                  >
                    {ind.num}
                  </span>
                  <span>{ind.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Industry Showcase Canvas */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
                transition={{ duration: 0.45, ease: editorialEase }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Realistic Interactive Mockup (7 cols) */}
                <div className="lg:col-span-7 h-[380px] sm:h-[440px] md:h-[480px]">
                  <IndustryMockupRenderer mockupType={activeIndustry.mockupType} />
                </div>

                {/* Right Column: Industry Details & Solution Breakdown (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Category Pill and Number */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#302B27]/8">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#B96545] font-semibold">
                      {activeIndustry.badge}
                    </span>
                    <span className="font-mono text-sm text-[#71645A] font-medium">
                      INDUSTRY {activeIndustry.num} / 08
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-serif text-[#302B27] font-semibold">
                      {activeIndustry.name}
                    </h3>
                    <p className="text-sm font-sans text-[#873F30] font-medium">
                      {activeIndustry.tagline}
                    </p>
                  </div>

                  {/* Capabilities List */}
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#71645A] font-semibold">
                      Platform Capabilities
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {activeIndustry.capabilities.map((cap, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs text-[#302B27]">
                          <span className="w-4 h-4 rounded-full bg-[#B96545]/15 text-[#873F30] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Challenge vs Solution Callout */}
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#302B27]/8 space-y-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#873F30] font-bold block">
                        The Operational Friction
                      </span>
                      <p className="text-xs text-[#71645A] mt-0.5 leading-relaxed">
                        {activeIndustry.challenge}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#302B27]/8">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#B96545] font-bold block">
                        Vuqentra Engineered Solution
                      </span>
                      <p className="text-xs text-[#302B27] font-medium mt-0.5 leading-relaxed">
                        {activeIndustry.solution}
                      </p>
                    </div>
                  </div>

                  {/* CTA button */}
                  <div className="pt-2">
                    <Link
                      href={`/#contact?service=${encodeURIComponent(activeIndustry.name)}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#302B27] text-[#F5F0E8] text-xs sm:text-sm font-medium hover:bg-[#873F30] transition-colors group"
                    >
                      <span>Discuss {activeIndustry.name} Solution</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D5A98C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quick Grid of All 8 Industries */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4">
            {INDUSTRIES_SERVED.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActiveIndustryId(ind.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                  activeIndustryId === ind.id
                    ? "bg-[#E8DCCB] border-2 border-[#B96545] shadow-sm"
                    : "bg-[#FFFFFF] border border-[#302B27]/8 hover:border-[#302B27]/25 hover:bg-[#FAF7F2]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#B96545] font-semibold block">
                  {ind.num}
                </span>
                <span className="text-xs sm:text-sm font-serif font-semibold text-[#302B27] block mt-1">
                  {ind.name}
                </span>
                <span className="text-[11px] text-[#71645A] font-sans mt-0.5 line-clamp-1 block">
                  {ind.badge}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
