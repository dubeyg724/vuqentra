"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, FileText, MessageSquare } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

const PROCESS_PHASES = [
  {
    num: "01",
    title: "Discover",
    artifact: "Workflow & Bottleneck Audit",
    description:
      "We start with how your business actually runs—the bottlenecks, manual spreadsheets, and handoffs—before recommending the software.",
    checklist: [
      "Review current tools, pain points, and goals",
      "Identify what should stay simple vs. be automated",
    ],
  },
  {
    num: "02",
    title: "Define",
    artifact: "Written Scope & Milestone Plan",
    description:
      "A clear written scope with defined milestones, so you know what we are building, in what order, and what it costs before work starts.",
    checklist: [
      "Clear deliverable list and architecture choices",
      "Agreed milestones and review checkpoints",
    ],
  },
  {
    num: "03",
    title: "Design & Build",
    artifact: "Interactive Staging Previews",
    description:
      "You review working previews as we progress and talk directly with the people designing and building—not through layers of account managers.",
    checklist: [
      "Iterative UI and backend milestones you can test",
      "Direct feedback loops with the build team",
    ],
  },
  {
    num: "04",
    title: "Launch & Support",
    artifact: "Clean Handover & Next-Step Plan",
    description:
      "A careful launch, a clean handover your team can actually use, and a practical plan for ongoing refinements.",
    checklist: [
      "Production deployment and sanity verification",
      "Documentation, credentials, and team walkthrough",
    ],
  },
];

const CLIENT_EXPECTATIONS = [
  {
    icon: MessageSquare,
    label: "Direct communication, person to person",
  },
  {
    icon: FileText,
    label: "Clear written scope before work starts",
  },
  {
    icon: Eye,
    label: "Regular progress previews you can review",
  },
];

export function HowVuqentraWorks() {
  const [activePhase, setActivePhase] = useState(0);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: editorialEase,
      },
    },
  };

  const currentPhase = PROCESS_PHASES[activePhase];

  return (
    <section
      id="process"
      className="scroll-mt-24 py-24 sm:py-32 section-dark-editorial border-y border-dark-hairline overflow-hidden select-none"
    >
      {/* Restrained terracotta ambient glow */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 w-[500px] h-[500px] rounded-full dark-ambient-glow blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative z-10 space-y-12 sm:space-y-14"
        >
          {/* Header */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accent">
                <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
                <span>How Vuqentra Works</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory font-normal leading-[1.14] tracking-tight">
                A calm, clear way to <span className="italic text-terracotta-accent">build.</span>
              </h2>
              <p className="text-sm sm:text-base text-dark-body leading-relaxed">
                Four straightforward phases with working previews throughout. Select any phase to inspect what happens and what you receive.
              </p>
            </div>

            <div className="font-mono text-xs text-dark-muted">
              Phase <span className="text-terracotta-accent font-semibold">{currentPhase.num}</span> / 04
            </div>
          </motion.div>

          {/* Interactive 4-Phase Timeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_PHASES.map((phase, idx) => {
              const isSelected = activePhase === idx;
              return (
                <motion.button
                  key={phase.num}
                  type="button"
                  variants={itemVariants}
                  onClick={() => setActivePhase(idx)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl p-5 sm:p-6 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A32] ${
                    isSelected ? "dark-editorial-card-active" : "dark-editorial-card"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-terracotta-accent tracking-wider">
                        {phase.num}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full transition-opacity ${
                          isSelected ? "bg-terracotta-accent opacity-100" : "bg-ivory opacity-20"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-ivory">
                      {phase.title}
                    </h3>
                    <p className="text-sm text-dark-body leading-relaxed">
                      {phase.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-dark-hairline font-mono text-[10px] uppercase tracking-wider text-terracotta-accent">
                    {phase.artifact}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Phase Deliverable Spotlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase.num}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: editorialEase }}
              className="rounded-2xl dark-editorial-pill p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-accent block">
                  Phase {currentPhase.num} Output &bull; {currentPhase.title}
                </span>
                <div className="font-serif text-xl sm:text-2xl text-ivory">
                  {currentPhase.artifact}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                {currentPhase.checklist.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm text-ivory">
                    <CheckCircle2 className="w-4 h-4 text-terracotta-accent shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Client Expectations Strip */}
          <motion.div
            variants={itemVariants}
            className="pt-8 border-t border-dark-hairline flex flex-wrap items-center gap-x-10 gap-y-4 text-xs sm:text-sm text-dark-body"
          >
            {CLIENT_EXPECTATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-terracotta-accent shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

export const Testimonial = HowVuqentraWorks;
