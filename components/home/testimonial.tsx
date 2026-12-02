"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { EDITORIAL_EASE, Reveal } from "@/components/ui/reveal";

interface WorkPhase {
  num: string;
  title: string;
  subtitle: string;
  summary: string;
  focusPoints: string[];
  deliverable: string;
  cadence: string;
}

const WORK_PHASES: WorkPhase[] = [
  {
    num: "01",
    title: "Discovery",
    subtitle: "Goals, workflows & constraints",
    summary:
      "We examine how your business operates today — the bottlenecks, manual spreadsheets, and customer touchpoints — so we solve the right problem from day one.",
    focusPoints: [
      "Audit existing tools, data flows, and pain points",
      "Separate essential day-one scope from future nice-to-haves",
    ],
    deliverable: "Workflow Audit & Priority Summary",
    cadence: "Days 1–3",
  },
  {
    num: "02",
    title: "Architecture & Scope",
    subtitle: "Clear plan before code begins",
    summary:
      "You get a straightforward written scope detailing the database model, technical stack, milestones, and fixed pricing expectations before any build starts.",
    focusPoints: [
      "Define user roles, integrations, and schema boundaries",
      "Lock clear milestone checkpoints and delivery timelines",
    ],
    deliverable: "Written Technical Scope & Milestone Plan",
    cadence: "Week 1",
  },
  {
    num: "03",
    title: "Design & Prototyping",
    subtitle: "Interfaces shaped around real tasks",
    summary:
      "We turn complex business workflows into calm, intuitive screens and clickable layouts so your team can validate flows before heavy engineering.",
    focusPoints: [
      "Wireframe core user journeys and edge cases early",
      "Establish cohesive typography, states, and responsive views",
    ],
    deliverable: "Interactive UI Direction & Component Flows",
    cadence: "Week 2",
  },
  {
    num: "04",
    title: "Iterative Build",
    subtitle: "Working software in steady increments",
    summary:
      "We build backend APIs, frontend interfaces, and integrations in weekly drops — giving you live staging links to test and steer as the product takes shape.",
    focusPoints: [
      "Review real working builds on staging every week",
      "Talk directly with the engineers writing your codebase",
    ],
    deliverable: "Live Staging Builds & Typed Repository",
    cadence: "Weekly Drops",
  },
  {
    num: "05",
    title: "Launch & Stewardship",
    subtitle: "Smooth handover & long-term care",
    summary:
      "We handle production deployment, domain/SSL hardening, and a practical team walkthrough — then stay available for refinements as your business grows.",
    focusPoints: [
      "Production verification, backups, and monitoring setup",
      "Clean documentation, credentials, and team onboarding",
    ],
    deliverable: "Production Release & Full Code Ownership",
    cadence: "Launch + Ongoing",
  },
];

export function HowVuqentraWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = WORK_PHASES[activeIndex];

  return (
    <section
      id="process"
      className="scroll-mt-24 below-fold-section relative bg-[#1A1715] text-[#FBF8F3] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle Ambient Terracotta Depth */}
      <div
        className="pointer-events-none absolute -right-24 top-12 w-[420px] h-[420px] rounded-full bg-[#C85A32]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        {/* Split Asymmetric Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-14 sm:mb-16">
            <div className="lg:col-span-5 pt-1">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#FBF8F3]/75">
                  How We Work
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[-0.02em] leading-[1.08] text-[#FBF8F3]">
                From first brief to{" "}
                <span className="italic text-[#C85A32]">
                  dependable software.
                </span>
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#FBF8F3]/70 max-w-2xl">
                Direct collaboration with the people designing and building your product
                &mdash; clear milestones, weekly previews, and zero agency layers.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 2-Zone Editorial Process Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Selectable 5-Phase Index */}
          <Reveal direction="right" distance={20} className="lg:col-span-5 border-t border-white/12">
            {WORK_PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={phase.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`relative w-full text-left py-5 px-4 border-b border-white/12 flex items-center justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A32] ${
                    isActive ? "bg-[#25211E]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  {/* Animated Sliding Terracotta Accent Bar */}
                  {isActive && (
                    <motion.span
                      layoutId="active-phase-accent"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 34,
                        duration: shouldReduceMotion ? 0 : undefined,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C85A32]"
                    />
                  )}

                  <div className="flex items-baseline gap-5 min-w-0">
                    <span
                      className={`font-mono text-xs font-semibold shrink-0 transition-colors ${
                        isActive ? "text-[#C85A32]" : "text-[#FBF8F3]/45"
                      }`}
                    >
                      {phase.num}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`font-serif text-xl sm:text-2xl tracking-tight transition-colors ${
                          isActive ? "text-[#FBF8F3]" : "text-[#FBF8F3]/75"
                        }`}
                      >
                        {phase.title}
                      </div>
                      <div className="text-xs text-[#FBF8F3]/50 mt-0.5 truncate">
                        {phase.subtitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? "text-[#C85A32] translate-x-0.5"
                        : "text-[#FBF8F3]/30"
                    }`}
                  />
                </button>
              );
            })}
          </Reveal>

          {/* Right: Active Phase Detail Panel with Smooth Crossfade */}
          <Reveal direction="left" distance={20} delay={0.1} className="lg:col-span-7">
            <div className="bg-[#231F1C] border border-white/12 p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[380px] sm:min-h-[420px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  className="flex flex-col justify-between flex-1"
                >
                  <div className="space-y-6">
                    {/* Top Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D5A98C]">
                        Phase {current.num} / 05
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[11px] font-medium text-[#FBF8F3]/85">
                        Typical cadence: {current.cadence}
                      </span>
                    </div>

                    {/* Phase Heading & Explanation */}
                    <div className="space-y-3">
                      <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#FBF8F3]">
                        {current.title}
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-[#FBF8F3]/75 max-w-xl">
                        {current.summary}
                      </p>
                    </div>

                    {/* Focus Points */}
                    <ul className="space-y-2.5 pt-2">
                      {current.focusPoints.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.08 + idx * 0.07,
                            ease: EDITORIAL_EASE,
                          }}
                          className="flex items-start gap-3 text-sm text-[#FBF8F3]/85"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#C85A32]/20 text-[#C85A32] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Deliverable Strip */}
                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="uppercase tracking-[0.16em] text-[#FBF8F3]/50 font-semibold">
                      Key Deliverable
                    </span>
                    <span className="font-medium text-[#D5A98C]">
                      {current.deliverable}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export const Testimonial = HowVuqentraWorks;
