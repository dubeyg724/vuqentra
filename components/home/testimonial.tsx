"use client";

import React from "react";
import { Eye, FileText, MessageSquare } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

const PROCESS_PHASES = [
  {
    num: "01",
    title: "Discover",
    description:
      "We start with how your business actually runs — the bottlenecks, the workarounds, and the manual steps holding things together. Only then do we choose the software.",
  },
  {
    num: "02",
    title: "Define",
    description:
      "A clear written scope with defined milestones, so you know what we are building, in what order, and what it costs before development begins.",
  },
  {
    num: "03",
    title: "Design & Build",
    description:
      "You review working previews as we progress and talk directly with the people designing and building — not through layers of account managers.",
  },
  {
    num: "04",
    title: "Launch & Support",
    description:
      "A careful launch, a clean handover your team can actually use, and a practical plan for ongoing refinements.",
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
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: editorialEase,
      },
    },
  };

  return (
    <section
      id="process"
      className="py-24 sm:py-32 section-dark-editorial border-y border-dark-hairline overflow-hidden select-none"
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
          className="relative z-10 space-y-12 sm:space-y-16"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="max-w-2xl space-y-4">
            <div className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accent">
              HOW VUQENTRA WORKS
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory font-normal leading-[1.14] tracking-tight">
              A calm, clear way to <span className="italic text-terracotta-accent">build.</span>
            </h2>
            <p className="text-sm sm:text-base text-dark-body leading-relaxed">
              Four straightforward phases, with previews all the way through. Clear scope, direct access, and a thoughtful launch.
            </p>
          </motion.div>

          {/* 4 Phases Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_PHASES.map((phase) => (
              <motion.div
                key={phase.num}
                variants={itemVariants}
                className="pt-6 border-t border-dark-hairline space-y-3"
              >
                <div className="font-mono text-xs font-semibold text-terracotta-accent tracking-wider">
                  {phase.num}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-ivory">
                  {phase.title}
                </h3>
                <p className="text-sm text-dark-body leading-relaxed">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>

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
