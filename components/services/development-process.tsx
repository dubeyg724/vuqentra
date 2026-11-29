"use client";

import React, { useState } from "react";
import { CheckCircle2, Flag, Rocket, Search, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { DEVELOPMENT_PROCESS_STEPS } from "@/data/services-data";

export function DevelopmentProcess() {
  const [activeStep, setActiveStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const icons = [Search, Flag, Terminal, Rocket];

  return (
    <section className="py-24 sm:py-32 lg:py-36 section-dark-editorial border-y border-dark-hairline overflow-hidden select-none">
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
        <div className="relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="max-w-3xl mb-14 sm:mb-20 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-secondary">
                DEVELOPMENT TIMELINE
              </span>
              <span className="w-8 h-px bg-secondary" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-normal leading-[1.15] tracking-tight">
              Our Structured <br />
              <span className="italic text-[#D5A98C]">Development Process.</span>
            </h2>

            <p className="text-sm sm:text-base text-dark-body leading-relaxed max-w-2xl font-normal pt-1">
              We follow a disciplined, four-phase delivery framework that ensures total
              clarity, milestone accountability, and engineering quality from kickoff
              to production deployment.
            </p>
          </motion.div>

          {/* Interactive Timeline Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {DEVELOPMENT_PROCESS_STEPS.map((step, idx) => {
              const Icon = icons[idx];
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "dark-editorial-card-active -translate-y-0.5"
                      : "dark-editorial-card"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-secondary">
                      {step.num}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                        isActive ? "bg-secondary text-white" : "dark-editorial-pill text-dark-body"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="font-serif text-lg font-medium text-[#F5F0E8]">
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Card */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: editorialEase }}
            className="p-8 sm:p-10 rounded-3xl dark-editorial-card"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-secondary">
                  <span>STAGE {DEVELOPMENT_PROCESS_STEPS[activeStep].num}</span>
                  <span>&bull;</span>
                  <span className="text-dark-muted">DELIVERY PHASE</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F0E8] font-medium leading-snug">
                  {DEVELOPMENT_PROCESS_STEPS[activeStep].title}
                </h3>

                <p className="font-serif text-base text-[#D5A98C] italic leading-relaxed">
                  &ldquo;{DEVELOPMENT_PROCESS_STEPS[activeStep].tagline}&rdquo;
                </p>

                <p className="text-sm text-dark-body leading-relaxed">
                  {DEVELOPMENT_PROCESS_STEPS[activeStep].description}
                </p>
              </div>

              <div className="lg:col-span-5 dark-editorial-card p-6 rounded-2xl space-y-3">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F0E8]">
                  Milestone Deliverables:
                </div>
                <ul className="space-y-2.5">
                  {DEVELOPMENT_PROCESS_STEPS[activeStep].deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-xs text-dark-body">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
