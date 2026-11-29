"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PROBLEM_SOLUTION_PAIRS } from "@/data/solutions-data";

export function HowWeHelpSection() {
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-[#FAF7F2] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                THE VUQENTRA ADVANTAGE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Bridging the Gap Between Operational Friction and{" "}
              <span className="italic font-serif text-[#B96545]">Digital Scale.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              See how typical business bottlenecks translate into engineered software platforms that save time,
              eliminate errors, and unlock new revenue.
            </p>
          </div>

          {/* 4 Problem vs Solution Cards */}
          <div className="space-y-6">
            {PROBLEM_SOLUTION_PAIRS.map((item) => (
              <div
                key={item.num}
                className="rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-6 sm:p-8 md:p-10 shadow-xs hover:border-[#B96545]/30 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Problem & Consequence (5 cols) */}
                  <div className="lg:col-span-5 space-y-4 p-5 sm:p-6 rounded-2xl bg-[#F5F0E8] border border-[#302B27]/8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#873F30] uppercase tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5 text-[#873F30]" />
                        Operational Friction {item.num}
                      </span>
                      <span className="font-mono text-xs text-[#71645A]">Bottleneck</span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#302B27]">
                      {item.problem}
                    </h3>

                    <div className="pt-2 border-t border-[#302B27]/8">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] font-semibold block">
                        The Business Consequence
                      </span>
                      <p className="text-xs text-[#71645A] mt-1 leading-relaxed">
                        {item.consequence}
                      </p>
                    </div>
                  </div>

                  {/* Center Column: Solution Arrow Bridge (1 col hidden on small) */}
                  <div className="lg:col-span-1 hidden lg:flex justify-center text-[#B96545]">
                    <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#B96545]/20 flex items-center justify-center font-serif text-sm font-bold">
                      ➔
                    </div>
                  </div>

                  {/* Right Column: Vuqentra Solution & How it Works (6 cols) */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#B96545] uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545]" />
                        Vuqentra Engineered Solution
                      </span>
                      <span className="font-mono text-xs text-[#873F30] font-semibold">
                        Custom Platform
                      </span>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-serif text-[#302B27] font-semibold">
                      {item.solution}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#71645A] leading-relaxed">
                      {item.howItWorks}
                    </p>

                    <div className="pt-2">
                      <Link
                        href={`/#contact?service=${encodeURIComponent(item.solution)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#302B27] hover:text-[#B96545] transition-colors group"
                      >
                        <span>Discuss Implementation for Your Team</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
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
