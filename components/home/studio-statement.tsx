"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Compass, Layers, MessageSquare } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

const STUDIO_PILLARS = [
  {
    icon: MessageSquare,
    num: "01",
    title: "Direct Engineer Collaboration",
    description:
      "Work straight with the designers and engineers building your product—no account-manager telephone.",
  },
  {
    icon: Layers,
    num: "02",
    title: "Maintainable Architecture",
    description:
      "Clear database schemas, typed interfaces, and structured codebases your business can grow with.",
  },
  {
    icon: Compass,
    num: "03",
    title: "Shaped Around Operations",
    description:
      "Every screen and automation starts from how your team and customers actually use it day to day.",
  },
];

export function StudioStatement() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: editorialEase,
      },
    },
  };

  return (
    <section
      id="studio"
      className="py-20 sm:py-28 bg-ivory border-t border-ink-subtle select-none overflow-hidden"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Studio Philosophy Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-5 space-y-5"
          >
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-terracotta-accessible font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span>Studio Ethos</span>
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-ink leading-[1.14] tracking-tight"
            >
              &ldquo;Software is not decoration.{" "}
              <span className="italic text-terracotta-accent">It&apos;s how things work.&rdquo;</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl font-normal"
            >
              We work directly with founders and business teams to design practical software,
              websites, and commerce systems built to last—without bloated agencies or buzzwords.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full btn-espresso-outline font-mono text-xs font-semibold tracking-wider uppercase no-underline hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
              >
                <span>Learn more about Vuqentra</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Bespoke Architectural Craft Diagram (No Stock Photo) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: editorialEase }}
              className="rounded-3xl bg-sand border border-ink-subtle p-4 sm:p-6 space-y-4 shadow-sm"
            >
              {/* Top Studio Architecture Strip */}
              <div className="rounded-2xl bg-espresso-ink text-ivory p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta-accent">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Vuqentra Engineering Standard</span>
                  </div>
                  <div className="font-serif text-xl text-ivory">
                    Interface Craft &rarr; Clean APIs &rarr; Reliable Data
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full dark-editorial-pill font-mono text-[10px] uppercase tracking-wider self-start sm:self-center shrink-0">
                  Remote-First Studio
                </span>
              </div>

              {/* Three Studio Pillar Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {STUDIO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.num}
                      className="rounded-2xl bg-white border border-ink-subtle p-4 flex flex-col justify-between space-y-4 transition-colors duration-200 hover-border-terracotta"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-terracotta-accessible">
                          {pillar.num}
                        </span>
                        <span className="w-8 h-8 rounded-xl bg-paper border border-ink-subtle text-espresso-ink flex items-center justify-center">
                          <Icon className="w-4 h-4 text-terracotta-accessible" />
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-serif text-lg text-espresso-ink leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-ink-muted leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Engineering Stack Bar */}
              <div className="rounded-xl bg-paper border border-ink-subtle px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                <span>Clean handover &bull; Documented repositories &bull; Full ownership</span>
                <span className="text-terracotta-accessible font-semibold">Built to maintain</span>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
