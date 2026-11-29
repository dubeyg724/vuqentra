"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CAPABILITIES_LIST } from "@/data/work-data";

export function WorkCapabilities() {
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                OUR CAPABILITIES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Good design meets{" "}
              <span className="italic font-serif text-[#B96545]">thoughtful engineering.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              We bridge the gap between creative visual direction and production-grade software engineering.
              Explore our core capabilities across design and technology.
            </p>
          </div>

          {/* 4 Capabilities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAPABILITIES_LIST.map((cap) => (
              <div
                key={cap.num}
                className="group relative rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-6 flex flex-col justify-between hover:border-[#B96545]/40 hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#302B27]/8">
                    <span className="font-mono text-xs font-bold text-[#B96545] px-2.5 py-1 rounded-full bg-[#B96545]/10">
                      {cap.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A]">
                      Capability
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-semibold text-[#302B27] group-hover:text-[#B96545] transition-colors">
                    {cap.title}
                  </h3>

                  <p className="text-xs text-[#71645A] leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#302B27]/8">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#302B27] group-hover:text-[#B96545] transition-colors"
                  >
                    <span>View Service Offerings</span>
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
