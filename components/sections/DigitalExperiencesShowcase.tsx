"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { EXPERIENCE_CATEGORIES, ExperienceCategory } from "@/data/interactive-experiences";
import { DynamicDesktopPreview } from "@/components/experiences/desktop-preview";
import { DynamicMobilePreview } from "@/components/experiences/mobile-preview";
import {
  LiveTelemetryWidget,
  NotificationPopupWidget,
  SecurityArchBadge,
} from "@/components/experiences/floating-widgets";

export function DigitalExperiencesShowcase() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const currentCategory: ExperienceCategory = EXPERIENCE_CATEGORIES[activeCategoryIndex];

  // Subtle 3D tilt handler
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -(y * 5),
      y: x * 5,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="experiences"
      className="py-24 sm:py-32 bg-[#F5F0E8] border-t border-[#221E1B]/10 relative select-none overflow-hidden"
    >
      {/* Subtle Ambient Sculptural Aura in Background */}
      <div
        className="pointer-events-none absolute -top-40 right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#C46849]/15 via-[#D5A98C]/20 to-[#EBE3D7]/40 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#EBE3D7]/50 via-[#C46849]/10 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        {/* 1. Section Introduction with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: editorialEase }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-16 gap-6 pb-8 border-b border-[#221E1B]/10"
        >
          <div className="max-w-2xl space-y-3">
            {/* Small Label */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#C46849] font-semibold">
                BEYOND THE ORDINARY
              </span>
              <span className="w-8 h-px bg-[#C46849]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#736B63] hidden sm:inline">
                DIGITAL EXPERIENCES, BROUGHT TO LIFE
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#221E1B] font-normal leading-[1.14] tracking-tight">
              Technology should feel <br className="hidden sm:inline" />
              <span className="italic text-[#C46849]">as good as it works.</span>
            </h2>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base text-[#736B63] leading-relaxed font-normal pt-1 max-w-xl">
              We combine thoughtful design and powerful engineering to create digital
              experiences that make complex business operations feel effortless.
            </p>
          </div>

          <div className="self-start lg:self-end">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#221E1B] text-[#221E1B] hover:text-white border border-[#221E1B]/15 font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-xs no-underline hover:-translate-y-0.5"
            >
              <span>Build an Experience</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* 2. Interactive Product Category Tabs (Four Tabs) */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: editorialEase }}
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none"
          role="tablist"
        >
          {EXPERIENCE_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`relative px-4 sm:px-6 py-3 rounded-full font-mono text-xs tracking-wider uppercase transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-2.5 ${
                  isActive
                    ? "text-white font-semibold shadow-md"
                    : "bg-white/70 hover:bg-white text-[#736B63] hover:text-[#221E1B] border border-[#221E1B]/10 hover:-translate-y-0.5"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeExperienceTab"
                    className="absolute inset-0 bg-[#C46849] rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`text-[10px] ${isActive ? "text-[#D5A98C]" : "text-[#736B63]"}`}>
                  {cat.num}
                </span>
                <span>{cat.tabLabel}</span>
              </button>
            );
          })}
        </motion.div>

        {/* 3. Main Interactive Visual Stage with 3D Tilt and Layered Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: editorialEase }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative rounded-3xl bg-gradient-to-b from-[#FAF6F0] via-white to-[#FAF6F0] border border-[#221E1B]/12 p-5 sm:p-8 lg:p-12 shadow-[0_25px_60px_-15px_rgba(34,30,27,0.08)] overflow-hidden"
        >
          {/* Subtle Stage Decorative Arch Graphic */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 rounded-full bg-gradient-to-bl from-[#C46849]/15 via-[#D5A98C]/20 to-transparent blur-2xl -z-10"
            aria-hidden="true"
          />

          {/* Dynamic Category Intro Header */}
          <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#221E1B]/8">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#C46849] font-semibold">
                <span>CATEGORY {currentCategory.num}</span>
                <span>&bull;</span>
                <span>{currentCategory.tagline}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#221E1B] font-medium leading-snug">
                {currentCategory.headline}
              </h3>
            </div>

            {/* Architecture Badge */}
            <div className="shrink-0">
              <SecurityArchBadge categoryId={currentCategory.id} />
            </div>
          </div>

          {/* Interactive Composition Stage */}
          <div className="relative w-full min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex items-center justify-center">
            {/* Desktop Preview Window (with 3D Tilt) */}
            <div
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: "transform 0.15s ease-out",
              }}
              className="relative w-full lg:w-[86%] xl:w-[84%] h-[380px] sm:h-[460px] lg:h-[490px] rounded-2xl border border-[#221E1B]/15 shadow-[0_20px_50px_-12px_rgba(34,30,27,0.18)] overflow-hidden bg-white z-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCategory.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                  transition={{ duration: 0.35, ease: editorialEase }}
                  className="w-full h-full"
                >
                  <DynamicDesktopPreview categoryId={currentCategory.id} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Overlapping Floating Mobile Preview */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [-4, 4, -4],
                      transition: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                    }
              }
              className={`absolute right-1 sm:right-4 lg:right-2 bottom-2 sm:-bottom-4 z-20 w-36 sm:w-48 aspect-[9/18] rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 bg-[#221E1B] shadow-[0_30px_60px_-12px_rgba(34,30,27,0.45)] border border-[#4A443B] ${
                currentCategory.id === "mobile-applications"
                  ? "scale-[1.08] lg:scale-[1.14] right-4 lg:right-8"
                  : "scale-95 lg:scale-100"
              } transition-all duration-300 hidden sm:block`}
            >
              {/* Phone Bezel Interior */}
              <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`mobile-${currentCategory.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    <DynamicMobilePreview categoryId={currentCategory.id} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Floating Live Telemetry Badge (Top-Left Offset) */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [3, -3, 3],
                      transition: { repeat: Infinity, duration: 5.5, ease: "easeInOut" },
                    }
              }
              className="absolute -top-3 left-2 sm:left-4 z-30 hidden md:block"
            >
              <LiveTelemetryWidget categoryId={currentCategory.id} />
            </motion.div>

            {/* Floating Notification Popup Widget (Bottom-Left Offset) */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [-3, 3, -3],
                      transition: { repeat: Infinity, duration: 6.5, ease: "easeInOut" },
                    }
              }
              className="absolute bottom-4 left-4 z-30 hidden lg:block max-w-[260px]"
            >
              <NotificationPopupWidget categoryId={currentCategory.id} />
            </motion.div>
          </div>

          {/* 4. Category Deep-Dive Metrics & Capabilities (Under the Stage) */}
          <div className="mt-10 sm:mt-12 pt-8 border-t border-[#221E1B]/10 space-y-8">
            {/* 4 Metric Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {currentCategory.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-4 rounded-2xl bg-white border border-[#221E1B]/8 shadow-2xs hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div className="text-[10px] font-mono text-[#736B63] uppercase tracking-wider">
                    {metric.label}
                  </div>
                  <div className="font-serif text-2xl sm:text-3xl font-medium text-[#221E1B] mt-1">
                    {metric.value}
                  </div>
                  {metric.change && (
                    <div className="text-[11px] font-mono text-[#C46849] mt-1 font-medium">
                      {metric.change}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 4 Core Architectural Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {currentCategory.capabilities.map((cap, i) => (
                <div
                  key={cap.title}
                  className="p-5 rounded-2xl bg-white border border-[#221E1B]/8 hover:border-[#C46849]/40 hover:-translate-y-1 transition-all duration-300 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#FAF6F0] text-[#C46849] flex items-center justify-center font-mono text-[10px] font-bold">
                      0{i + 1}
                    </span>
                    <h4 className="font-serif text-sm font-medium text-[#221E1B]">
                      {cap.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#736B63] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Tech Foundation Bar & Discuss CTA */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#FAF6F0] border border-[#221E1B]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#736B63]">
                  Demonstrated Tech Foundation:
                </div>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {currentCategory.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#221E1B]/8 font-mono text-[11px] text-[#221E1B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C46849] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 self-start sm:self-center shrink-0 no-underline"
              >
                <span>Discuss {currentCategory.tabLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
