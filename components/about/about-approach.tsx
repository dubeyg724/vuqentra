"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

interface TransformationStep {
  id: string;
  num: string;
  title: string;
  label: string;
  summary: string;
  deliverable: string;
  color: string;
}

const TRANSFORMATION_STEPS: TransformationStep[] = [
  {
    id: "challenge",
    num: "01",
    title: "Business Challenge",
    label: "Root Inception",
    summary:
      "A real-world commercial bottleneck, manual operational friction, disconnected legacy tools, or an unexploited digital market opportunity.",
    deliverable: "Identified operational gap and business goals",
    color: "#71645A",
  },
  {
    id: "understanding",
    num: "02",
    title: "Understanding",
    label: "Contextual Discovery",
    summary:
      "Decomposing everyday workflows, team handoffs, user friction points, and legacy data flows to see how the organization actually operates.",
    deliverable: "Process mapping & requirements architecture",
    color: "#D5A98C",
  },
  {
    id: "strategy",
    num: "03",
    title: "Product Strategy",
    label: "System Blueprint",
    summary:
      "Synthesizing findings into an actionable technical roadmap, establishing system boundaries, schema structures, and milestone priorities.",
    deliverable: "Architecture blueprint & milestone scope",
    color: "#B96545",
  },
  {
    id: "design",
    num: "04",
    title: "Design",
    label: "Intuitive Interfaces",
    summary:
      "Designing ergonomic digital interfaces and responsive UI systems that turn high-density operational data into clean, effortless workflows.",
    deliverable: "Comprehensive component systems & prototypes",
    color: "#B96545",
  },
  {
    id: "engineering",
    num: "05",
    title: "Engineering",
    label: "Robust Implementation",
    summary:
      "Full-stack implementation with strict TypeScript typing, resilient backend logic, relational schemas, automated tests, and secure APIs.",
    deliverable: "Type-safe codebase & multi-tenant infrastructure",
    color: "#873F30",
  },
  {
    id: "solution",
    num: "06",
    title: "Digital Solution",
    label: "Operational Reality",
    summary:
      "A polished, scalable digital platform deployed into production — powering daily business operations, users, and sustainable commercial growth.",
    deliverable: "Resilient live platform with ongoing evolution",
    color: "#302B27",
  },
];

export function AboutApproach() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const currentStep = TRANSFORMATION_STEPS[activeStepIndex];

  return (
    <section
      id="approach"
      className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/50 border-t border-[#302B27]/10 relative overflow-hidden select-none"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Heading & Explanatory Narrative */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
                HOW WE THINK
              </span>
              <span className="w-8 h-px bg-[#B96545]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.14] tracking-tight">
              Turning complexity <br />
              <span className="italic text-[#B96545]">into clarity.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#71645A] leading-relaxed font-normal">
              <p>
                Every software system exists in service of an operational reality.
                We look past surface-level symptoms to diagnose the underlying
                friction in business processes, fragmented spreadsheets, and
                disconnected tools.
              </p>
              <p>
                Through a disciplined chain of understanding, product architecture,
                ergonomic design, and robust engineering, we transform ambiguous
                business challenges into dependable software platforms.
              </p>
            </div>

            {/* Quick Flow Breadcrumb Indicator */}
            <div className="pt-4 border-t border-[#302B27]/10">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#71645A] mb-3">
                Transformation Progression:
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#302B27]">
                <span className="font-medium">Challenge</span>
                <ChevronRight className="w-3 h-3 text-[#B96545]" />
                <span className="font-medium">Understanding</span>
                <ChevronRight className="w-3 h-3 text-[#B96545]" />
                <span className="font-medium">Strategy</span>
                <ChevronRight className="w-3 h-3 text-[#B96545]" />
                <span className="font-medium">Design</span>
                <ChevronRight className="w-3 h-3 text-[#B96545]" />
                <span className="font-medium">Engineering</span>
                <ChevronRight className="w-3 h-3 text-[#B96545]" />
                <span className="text-[#B96545] font-bold">Solution</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Visual Transformation Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: editorialEase }}
            className="lg:col-span-7 rounded-3xl bg-white border border-[#302B27]/12 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)] p-6 sm:p-8 lg:p-10 space-y-8"
          >
            {/* Top Stage Bar: Step Pills */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold tracking-wider uppercase text-[#302B27]">
                  Interactive Lifecycle Stage
                </span>
                <span className="font-mono text-xs text-[#B96545] font-semibold">
                  Step {currentStep.num} of 06
                </span>
              </div>

              {/* Progress Connector Track */}
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                {TRANSFORMATION_STEPS.map((step, idx) => {
                  const isActive = activeStepIndex === idx;
                  const isPassed = activeStepIndex > idx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#B96545] shadow-xs"
                          : isPassed
                          ? "bg-[#D5A98C]"
                          : "bg-[#E8DCCB] hover:bg-[#D5A98C]/60"
                      }`}
                      aria-label={`Jump to stage ${step.num}: ${step.title}`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Active Stage Display Card */}
            <div className="min-h-[260px] rounded-2xl bg-[#FAF6F0] border border-[#302B27]/8 p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
                  transition={{ duration: 0.35, ease: editorialEase }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#E8DCCB] font-mono text-xs font-semibold text-[#B96545]">
                        PHASE {currentStep.num}
                      </span>
                      <span className="font-mono text-xs text-[#71645A] uppercase tracking-wider">
                        {currentStep.label}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white border border-[#302B27]/8 flex items-center justify-center text-[#B96545]">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#302B27] font-medium leading-snug">
                    {currentStep.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#71645A] leading-relaxed">
                    {currentStep.summary}
                  </p>

                  <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#302B27]">
                    <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0" />
                    <span>Focus: {currentStep.deliverable}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows for Stage */}
              <div className="pt-6 mt-4 border-t border-[#302B27]/8 flex items-center justify-between">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="font-mono text-xs uppercase tracking-wider text-[#71645A] hover:text-[#302B27] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  &larr; Previous Stage
                </button>

                <button
                  type="button"
                  disabled={activeStepIndex === TRANSFORMATION_STEPS.length - 1}
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      Math.min(TRANSFORMATION_STEPS.length - 1, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#B96545] hover:text-[#873F30] font-semibold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <span>Next Stage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Overview Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
              {TRANSFORMATION_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                    activeStepIndex === idx
                      ? "bg-[#FAF6F0] border-[#B96545] shadow-xs"
                      : "bg-white border-[#302B27]/8 hover:border-[#302B27]/20"
                  }`}
                >
                  <div className="font-mono text-[10px] text-[#D5A98C] font-semibold">
                    {s.num}
                  </div>
                  <div className="font-serif text-xs font-medium text-[#302B27] truncate mt-0.5">
                    {s.title}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
