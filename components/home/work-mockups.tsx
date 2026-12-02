"use client";

import React from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "@/components/ui/reveal";

/**
 * Featured storefront editorial demo: Maison Terracotta (Artisanal E-commerce).
 */
export function FeaturedStorefrontMockup() {
  return (
    <div className="w-full bg-[#D8D3C8] p-4 sm:p-6 lg:p-8 overflow-hidden">
      <div className="w-full bg-[#FBF8F3] shadow-[0_24px_55px_-18px_rgba(26,23,21,0.18)] overflow-hidden text-[#1A1715]">
        {/* Storefront Navigation Bar */}
        <div className="px-5 sm:px-8 py-3.5 bg-[#FCFBF8] border-b border-[#1A1715]/8 flex items-center justify-between gap-4">
          <span className="font-serif italic text-base sm:text-lg font-medium tracking-tight">
            Maison Terracotta
          </span>

          <div className="hidden sm:flex items-center gap-6 text-[9px] font-sans tracking-[0.18em] uppercase text-[#5C544D]">
            <span>Objects</span>
            <span>Collections</span>
            <span>Studio Notes</span>
          </div>

          <span className="text-[9px] font-sans tracking-[0.16em] uppercase text-[#5C544D]">
            Cart (2)
          </span>
        </div>

        {/* Storefront Split Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[280px] sm:min-h-[380px] lg:min-h-[430px]">
          {/* Left Editorial Copy */}
          <div className="md:col-span-5 bg-[#F2EEE7] p-7 sm:p-10 lg:p-14 flex flex-col justify-center items-start space-y-6">
            <span className="text-[9px] font-sans tracking-[0.2em] uppercase text-[#B34A24] font-semibold">
              Kiln Edition &middot; Small Batch
            </span>

            <h4 className="font-serif italic text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.08] tracking-tight text-[#1A1715]">
              Hand-thrown clay for
              <br />
              considered spaces.
            </h4>

            <span className="inline-flex items-center px-5 py-2.5 bg-[#23201D] text-[#FBF8F3] text-[10px] font-sans font-medium tracking-wide transition-transform duration-300 group-hover:translate-x-1">
              Browse collection
            </span>
          </div>

          {/* Right Sculptural Ceramic Silhouette */}
          <div className="md:col-span-7 relative bg-[#CFC9BA] min-h-[220px] sm:min-h-[340px] flex items-end justify-center overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.24) 0%, transparent 65%)",
              }}
            />

            {/* Minimalist Terracotta Ceramic Vessel */}
            <div className="relative flex flex-col items-center pb-0 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02]">
              <div className="w-12 sm:w-14 h-5 sm:h-6 rounded-t-md bg-[#A65031]" />
              <div className="w-32 sm:w-40 lg:w-44 h-36 sm:h-48 lg:h-52 rounded-t-[44px] rounded-b-[16px] bg-gradient-to-b from-[#B25938] to-[#873B21] shadow-[0_24px_38px_-12px_rgba(26,23,21,0.35)]" />
              <div className="w-36 sm:w-44 h-3 bg-[#B8B0A1] rounded-full opacity-55 -mt-1 blur-[2px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Left bottom demo: StrategyBugs Multi-Tenant Studio Operations SaaS.
 */
export function OperationsDashboardMockup() {
  const shouldReduceMotion = useReducedMotion();
  const sprintBars = [
    { label: "Design", height: "54%", color: "bg-[#7E998B]" },
    { label: "Backend", height: "72%", color: "bg-[#7E998B]" },
    { label: "QA", height: "48%", color: "bg-[#7E998B]" },
    { label: "Payroll", height: "86%", color: "bg-[#C85A32]" },
  ];

  return (
    <div className="relative w-full aspect-[16/10] bg-[#DCE2DF] p-6 sm:p-8 lg:p-10 flex items-center justify-center overflow-hidden">
      <div
        className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#CBD5D0] transition-transform duration-700 group-hover:scale-110"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full h-full bg-[#FCFBF8] shadow-[0_20px_44px_-16px_rgba(26,23,21,0.16)] border border-[#1A1715]/8 flex flex-col justify-between overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        {/* Top Bar */}
        <div className="px-4 sm:px-5 py-2.5 sm:py-3 bg-white border-b border-[#1A1715]/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-[#2A5342] text-white text-[8px] font-semibold flex items-center justify-center">
              SB
            </span>
            <span className="text-[11px] font-semibold text-[#1A1715]">StrategyBugs</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#E9EFEA] text-[#2A5342] text-[9px] font-medium">
            Xero Synced
          </span>
        </div>

        {/* Utilization Chart */}
        <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-[9px] text-[#5C544D]">Multi-Tenant Console</div>
              <div className="text-sm sm:text-base font-semibold text-[#1A1715] mt-0.5">
                Team Utilization &amp; Timesheets
              </div>
            </div>
            <span className="text-xs font-semibold text-[#C85A32]">94% logged</span>
          </div>

          <div className="h-24 sm:h-28 flex items-end justify-between gap-3 sm:gap-4 pt-4 border-b border-[#1A1715]/10">
            {sprintBars.map((bar, idx) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center justify-end h-full">
                <motion.div
                  initial={{ scaleY: shouldReduceMotion ? 1 : 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + idx * 0.09,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`w-full origin-bottom ${bar.color}`}
                  style={{ height: bar.height }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1.5 text-[8px] text-[#5C544D]">
            {sprintBars.map((bar) => (
              <span key={bar.label} className="flex-1 text-center">
                {bar.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Right bottom demo: Solace Wellness Appointment & Intake Platform.
 */
export function TravelPlatformMockup() {
  return (
    <div className="relative w-full aspect-[16/10] bg-[#E9DDD4] p-6 sm:p-8 lg:p-10 flex items-center overflow-hidden">
      {/* Right-Side Calendar Grid Accent */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 w-[60%] h-[80%] rounded-tl-[56px] bg-[#D7C8BA] border-t border-l border-[#1A1715]/8 p-5 flex flex-col justify-between transition-transform duration-700 ease-out group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between text-[9px] uppercase tracking-wider text-[#5C544D]">
          <span>Practitioner Slots</span>
          <span className="text-[#B34A24] font-semibold">Live</span>
        </div>
        <div className="grid grid-cols-2 gap-2 my-auto">
          {["09:30 AM", "11:00 AM", "02:30 PM", "04:15 PM"].map((slot, idx) => (
            <div
              key={slot}
              className={`px-2.5 py-2 text-[10px] font-medium border transition-colors duration-300 ${
                idx === 2
                  ? "bg-[#C85A32] border-[#C85A32] text-white"
                  : "bg-[#FBF8F3]/85 border-[#1A1715]/10 text-[#1A1715]"
              }`}
            >
              {slot}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Tilted Booking Card */}
      <div className="relative z-10 w-[56%] sm:w-[50%] min-h-[78%] -rotate-[2deg] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:-translate-y-1 bg-[#FCFBF8] shadow-[0_22px_48px_-14px_rgba(26,23,21,0.2)] border border-[#1A1715]/8 p-4 sm:p-6 flex flex-col justify-between">
        <div className="flex items-center gap-1.5 text-[9px] font-sans font-semibold tracking-[0.18em] uppercase text-[#C85A32]">
          <CalendarCheck className="w-3 h-3" />
          <span>Confirmed</span>
        </div>

        <div className="space-y-1.5 py-3">
          <div className="font-serif italic text-lg sm:text-xl font-normal text-[#1A1715] leading-[1.15]">
            Solace Wellness
          </div>
          <div className="text-[10px] text-[#5C544D]">Thu, 2:30 PM &middot; Intake Complete</div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-[9px] font-medium text-[#2A5342]">
          <CheckCircle2 className="w-3 h-3 shrink-0" />
          <span>WhatsApp reminder sent</span>
        </div>
      </div>
    </div>
  );
}
