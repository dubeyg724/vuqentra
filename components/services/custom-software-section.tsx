"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { CUSTOM_SOFTWARE_CAPABILITIES } from "@/data/services-data";

export function CustomSoftwareSection() {
  const [activeCapabilityIndex, setActiveCapabilityIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const currentCap = CUSTOM_SOFTWARE_CAPABILITIES[activeCapabilityIndex];

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/40 border-t border-[#302B27]/10 relative overflow-hidden select-none">
      <Container size="wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: editorialEase }}
          className="max-w-3xl mb-14 sm:mb-20 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
              CUSTOM SOFTWARE &amp; SAAS
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            Software Designed <br />
            <span className="italic text-[#B96545]">Around Your Business.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            Off-the-shelf software often forces your business into someone else&apos;s
            workflow. We engineer custom platforms, multi-tenant architectures, and
            specialized operational engines built specifically for your competitive
            advantage.
          </p>
        </motion.div>

        {/* Two-Column Interactive Software Suite Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Software Capabilities Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {CUSTOM_SOFTWARE_CAPABILITIES.map((cap, idx) => {
              const isActive = activeCapabilityIndex === idx;
              return (
                <button
                  key={cap.title}
                  type="button"
                  onClick={() => setActiveCapabilityIndex(idx)}
                  className={`w-full p-4 sm:p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#B96545] shadow-md -translate-y-0.5"
                      : "bg-white/60 hover:bg-white border-[#302B27]/8 hover:border-[#302B27]/20"
                  }`}
                >
                  <div>
                    <div className="font-serif text-base sm:text-lg font-medium text-[#302B27]">
                      {cap.title}
                    </div>
                    <div className="text-xs text-[#71645A] line-clamp-1 mt-0.5">
                      {cap.desc}
                    </div>
                  </div>

                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#FAF6F0] border border-[#302B27]/8 font-mono text-[10px] text-[#B96545] font-semibold">
                    {cap.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: High-Fidelity Custom Software Dashboard Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: editorialEase }}
            className="lg:col-span-7 rounded-3xl bg-white border border-[#302B27]/12 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.1)] p-6 sm:p-8 space-y-6"
          >
            {/* Window Chrome Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#302B27]/10 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]" />
                <span className="font-bold text-[#302B27]">INTERNAL SUITE ENGINE</span>
              </div>
              <span className="text-[10px] text-[#71645A] uppercase">
                Active Module: {currentCap.badge}
              </span>
            </div>

            {/* Simulated Software Workspace */}
            <div className="p-6 rounded-2xl bg-[#FAF6F0] border border-[#302B27]/8 space-y-5">
              <div className="space-y-1">
                <div className="font-mono text-[10px] text-[#B96545] uppercase tracking-wider font-semibold">
                  FOCUSED ARCHITECTURE
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#302B27]">
                  {currentCap.title}
                </h3>
                <p className="text-sm text-[#71645A] leading-relaxed">
                  {currentCap.desc}
                </p>
              </div>

              {/* Realistic Telemetry Grid */}
              <div className="grid grid-cols-3 gap-3 font-mono text-center">
                <div className="p-3 rounded-xl bg-white border border-[#302B27]/8">
                  <div className="text-[10px] text-[#71645A]">Isolation</div>
                  <div className="text-sm font-bold text-[#302B27] mt-0.5">Strict RLS</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#302B27]/8">
                  <div className="text-[10px] text-[#71645A]">Availability</div>
                  <div className="text-sm font-bold text-[#B96545] mt-0.5">99.99%</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#302B27]/8">
                  <div className="text-[10px] text-[#71645A]">Data Flow</div>
                  <div className="text-sm font-bold text-[#302B27] mt-0.5">Real-Time</div>
                </div>
              </div>

              {/* Live Metric Bars Simulation */}
              <div className="p-4 rounded-xl bg-white border border-[#302B27]/8 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#302B27] font-semibold">Workload Velocity</span>
                  <span className="text-[#B96545]">+24% Optimizing</span>
                </div>
                <div className="flex items-end gap-2 h-14 pt-2">
                  <div className="flex-1 bg-[#E8DCCB] h-2/5 rounded-t-sm" />
                  <div className="flex-1 bg-[#E8DCCB] h-3/5 rounded-t-sm" />
                  <div className="flex-1 bg-[#D5A98C] h-4/5 rounded-t-sm" />
                  <div className="flex-1 bg-[#B96545] h-full rounded-t-sm" />
                </div>
              </div>
            </div>

            {/* Bottom Inquire CTA */}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-[#71645A]">
                Need a similar custom architecture?
              </span>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider uppercase text-[#B96545] hover:text-[#873F30] transition-colors"
              >
                <span>Discuss System Scope</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
