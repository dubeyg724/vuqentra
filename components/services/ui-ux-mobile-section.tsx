"use client";

import React from "react";
import { CheckCircle2, Laptop, Smartphone, Tablet } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { UI_UX_MOBILE_CAPABILITIES } from "@/data/services-data";

export function UiUxMobileSection() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/10 relative overflow-hidden select-none">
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
              UI/UX &amp; MOBILE APPLICATIONS
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            Thoughtful Experiences <br />
            <span className="italic text-[#B96545]">Across Every Screen.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            Software should feel intuitive, ergonomic and effortless to work with.
            We design unified visual systems that perform with identical elegance
            on large desktop monitors, touch tablets, and mobile phones.
          </p>
        </motion.div>

        {/* Multi-Device Mockup Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: editorialEase }}
          className="relative rounded-3xl bg-[#E8DCCB]/60 border border-[#302B27]/12 p-6 sm:p-10 lg:p-12 mb-16 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)] overflow-hidden"
        >
          {/* Subtle Stage Gradient */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-gradient-to-bl from-[#B96545]/15 via-[#D5A98C]/20 to-transparent blur-2xl"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Desktop Mockup (7 cols) */}
            <div className="lg:col-span-8 rounded-2xl bg-white border border-[#302B27]/10 p-3 sm:p-4 shadow-md space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8 text-[11px] font-mono text-[#71645A]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B96545]" />
                  <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
                  <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
                  <span className="ml-2">portal.workspace.internal</span>
                </div>
                <span className="flex items-center gap-1 text-[#302B27]">
                  <Laptop className="w-3.5 h-3.5" /> Desktop UI
                </span>
              </div>

              {/* Internal Desktop Canvas */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-[#FAF6F0] space-y-1">
                  <div className="text-[10px] text-[#71645A] font-mono">Workspace Volume</div>
                  <div className="font-serif text-lg font-bold text-[#302B27]">$248,500</div>
                  <div className="text-[9px] font-mono text-emerald-700">+18% MoM</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] space-y-1">
                  <div className="text-[10px] text-[#71645A] font-mono">Active Users</div>
                  <div className="font-serif text-lg font-bold text-[#302B27]">3,420</div>
                  <div className="text-[9px] font-mono text-[#B96545]">Verified</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] space-y-1">
                  <div className="text-[10px] text-[#71645A] font-mono">System P99</div>
                  <div className="font-serif text-lg font-bold text-[#302B27]">12.4ms</div>
                  <div className="text-[9px] font-mono text-[#71645A]">Zero Lag</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6F0] flex items-center justify-between text-xs font-mono">
                <span className="text-[#302B27]">Component-Driven Ergonomics</span>
                <span className="text-[#B96545] font-semibold">WCAG AA Compliant</span>
              </div>
            </div>

            {/* Mobile / Tablet Overlap (4 cols) */}
            <div className="lg:col-span-4 flex items-center justify-center gap-4">
              {/* Tablet Frame */}
              <div className="w-36 sm:w-44 aspect-[3/4] rounded-2xl bg-[#1F1D1A] p-2 shadow-xl border border-[#302B27]/30">
                <div className="w-full h-full rounded-xl bg-white p-2.5 flex flex-col justify-between text-[10px]">
                  <div className="flex items-center justify-between pb-1 border-b border-[#302B27]/8">
                    <span className="font-serif font-bold text-[#302B27]">Tablet POS</span>
                    <Tablet className="w-3 h-3 text-[#B96545]" />
                  </div>
                  <div className="space-y-1">
                    <div className="p-1.5 rounded-md bg-[#FAF6F0] text-[9px] font-mono">
                      Orders Queue (14)
                    </div>
                    <div className="p-1.5 rounded-md bg-[#FAF6F0] text-[9px] font-mono">
                      Table 04: Dining
                    </div>
                  </div>
                  <div className="p-1 rounded bg-[#B96545] text-white text-center font-mono text-[8px]">
                    Touch Optimised
                  </div>
                </div>
              </div>

              {/* Mobile Phone Frame */}
              <div className="w-28 sm:w-32 aspect-[9/18] rounded-2xl bg-[#1F1D1A] p-1.5 shadow-2xl border border-[#302B27]/40">
                <div className="w-full h-full rounded-xl bg-white p-2 flex flex-col justify-between text-[9px]">
                  <div className="flex justify-between items-center pb-1 border-b border-[#302B27]/8">
                    <span className="font-serif font-bold text-[#302B27]">Client App</span>
                    <Smartphone className="w-3 h-3 text-[#B96545]" />
                  </div>
                  <div className="p-1 rounded bg-[#FAF6F0] text-center font-mono text-[8px]">
                    Push Enabled
                  </div>
                  <div className="p-1 rounded bg-[#302B27] text-white text-center font-mono text-[8px]">
                    Fast Pay
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 6 Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UI_UX_MOBILE_CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: editorialEase,
              }}
              className="p-6 rounded-2xl bg-white border border-[#302B27]/10 hover:border-[#B96545]/40 hover:-translate-y-1 transition-all duration-300 shadow-2xs space-y-2"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0" />
                <h3 className="font-serif text-lg font-medium text-[#302B27]">
                  {cap.title}
                </h3>
              </div>
              <p className="text-xs text-[#71645A] leading-relaxed pl-6">
                {cap.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
