"use client";

import React from "react";
import { ArrowUpRight, Compass, Cpu, Layers, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

export function AboutPrinciples() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const principles = [
    {
      num: "01",
      title: "Business-First Thinking",
      statement:
        "We start by understanding the real problem before deciding what technology to use.",
      detail:
        "Every line of code and architectural decision must serve an authentic operational or commercial objective.",
      icon: Compass,
      tag: "Diagnosis First",
    },
    {
      num: "02",
      title: "Thoughtful Product Design",
      statement:
        "We believe software should feel intuitive, useful and easy to work with.",
      detail:
        "Complex workflows deserve clarity. We eliminate unnecessary friction so teams can operate with effortless focus.",
      icon: Sparkles,
      tag: "Operational UX",
    },
    {
      num: "03",
      title: "Practical Engineering",
      statement:
        "We focus on maintainable architecture, reliable systems and purposeful technology choices.",
      detail:
        "We avoid chasing short-lived trends in favor of robust, type-safe foundations that stand up under actual daily load.",
      icon: Cpu,
      tag: "Resilient Systems",
    },
    {
      num: "04",
      title: "Long-Term Thinking",
      statement:
        "We build with future requirements, adaptability and continued improvement in mind.",
      detail:
        "Software is never static. We architect modular, clean systems designed to expand gracefully as your business evolves.",
      icon: Layers,
      tag: "Sustainable Scale",
    },
  ];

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
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="max-w-3xl mb-14 sm:mb-20 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-secondary">
                WHAT DEFINES US
              </span>
              <span className="w-8 h-px bg-secondary" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5F0E8] font-normal leading-[1.15] tracking-tight">
              What drives the way <span className="italic text-[#D5A98C]">we build.</span>
            </h2>

            <p className="text-sm sm:text-base text-dark-body leading-relaxed max-w-2xl font-normal pt-1">
              Our guiding principles are not decorative statements. They define every architectural choice, design iteration, and engineering decision we make across every engagement.
            </p>
          </motion.div>

          {/* 2x2 Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {principles.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.65,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                    ease: editorialEase,
                  }}
                  className="group relative p-8 sm:p-10 rounded-3xl dark-editorial-card hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  {/* Top Row: Number & Tag */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-6 border-b border-dark-hairline">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-base font-semibold text-secondary">
                          {p.num}
                        </span>
                        <span className="w-5 h-px bg-secondary" />
                        <span className="font-mono text-[11px] tracking-wider uppercase text-dark-muted">
                          {p.tag}
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl dark-editorial-pill text-secondary group-hover:bg-secondary group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Principle Title */}
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E8] group-hover:text-[#D5A98C] transition-colors leading-snug">
                      {p.title}
                    </h3>

                    {/* Core Statement */}
                    <blockquote className="font-serif text-base sm:text-lg text-[#F5F0E8] font-normal leading-relaxed italic border-l-2 border-secondary pl-4">
                      &ldquo;{p.statement}&rdquo;
                    </blockquote>

                    {/* Supporting Nuance */}
                    <p className="text-xs sm:text-sm text-dark-body leading-relaxed pt-2">
                      {p.detail}
                    </p>
                  </div>

                  {/* Subtle Indicator */}
                  <div className="pt-8 mt-6 border-t border-dark-hairline flex items-center justify-between font-mono text-xs text-dark-muted">
                    <span>VUQENTRA PILLAR</span>
                    <ArrowUpRight className="w-4 h-4 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
