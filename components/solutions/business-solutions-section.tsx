"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BUSINESS_SOLUTIONS_LIST } from "@/data/solutions-data";

export function BusinessSolutionsSection() {
  return (
    <section id="business-solutions" className="py-20 md:py-28 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                CORE PLATFORM CAPABILITIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Comprehensive Digital Systems Built for{" "}
              <span className="italic font-serif text-[#B96545]">Operational Excellence.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              We architect resilient, custom business software, mobile-ready portals, and automated backends
              tailored for immediate operational impact and long-term scale.
            </p>
          </div>

          {/* 8 Business Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_SOLUTIONS_LIST.map((sol) => (
              <div
                key={sol.num}
                className="group relative rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#B96545]/40 hover:shadow-[0_15px_35px_-10px_rgba(48,43,39,0.08)]"
              >
                <div className="space-y-5">
                  {/* Top Bar with Number and Badge */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#B96545] px-2.5 py-1 rounded-full bg-[#B96545]/10">
                      {sol.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#302B27]/6">
                      {sol.badge}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-semibold text-[#302B27] group-hover:text-[#873F30] transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs text-[#71645A] leading-relaxed">
                      {sol.summary}
                    </p>
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-2 pt-2 border-t border-[#302B27]/6">
                    {sol.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#302B27]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-6 mt-4 border-t border-[#302B27]/6">
                  <Link
                    href={`/#contact?service=${encodeURIComponent(sol.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#302B27] group-hover:text-[#B96545] transition-colors"
                  >
                    <span>Request Engineering Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
