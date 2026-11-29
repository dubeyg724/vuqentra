"use client";

import React from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SOLUTIONS_PROCESS_STEPS } from "@/data/solutions-data";

export function SolutionsProcess() {
  return (
    <section className="py-20 md:py-28 lg:py-36 section-dark-editorial border-y border-dark-hairline overflow-hidden select-none">
      {/* Warm secondary ambient glow */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 w-[520px] h-[520px] rounded-full dark-ambient-glow blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 -bottom-24 w-[420px] h-[420px] rounded-full dark-ambient-glow blur-3xl opacity-55"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="relative z-10 space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-secondary font-semibold">
                METHODICAL ENGINEERING
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#F5F0E8] tracking-tight leading-[1.12]">
              From Operational Friction to{" "}
              <span className="italic font-serif text-[#D5A98C]">Deployed Production.</span>
            </h2>
            <p className="text-base sm:text-lg text-dark-body font-sans leading-relaxed">
              We follow a disciplined engineering methodology designed to deconstruct your business processes,
              architect robust data structures, and launch dependable software.
            </p>
          </div>

          {/* 4 Steps Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOLUTIONS_PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="relative rounded-3xl dark-editorial-card p-6 flex flex-col justify-between hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Step Number & Title */}
                  <div className="flex items-center justify-between pb-3 border-b border-dark-hairline">
                    <span className="font-mono text-xs font-bold text-secondary px-2.5 py-1 rounded-full dark-editorial-pill">
                      STAGE {step.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-dark-muted">
                      Step 0{step.num} of 04
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-[#F5F0E8]">
                    {step.title}
                  </h3>

                  <p className="text-xs font-medium text-[#D5A98C]">
                    {step.headline}
                  </p>

                  <p className="text-xs text-dark-body leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables tags */}
                <div className="pt-6 mt-4 border-t border-dark-hairline space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-dark-muted font-semibold block">
                    Deliverables
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {step.deliverables.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full dark-editorial-pill"
                      >
                        <Check className="w-2.5 h-2.5 text-secondary" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
