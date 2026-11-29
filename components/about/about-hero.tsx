"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Database, Layers } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

export function AboutHero() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: editorialEase,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: editorialEase,
      },
    },
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 lg:pt-24 lg:pb-36 bg-[#F5F0E8] overflow-hidden select-none">
      {/* Background Sculptural Terracotta Aura */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#B96545]/15 via-[#D5A98C]/20 to-[#E8DCCB]/40 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-10 w-[450px] h-[450px] rounded-full bg-gradient-to-br from-[#E8DCCB]/50 via-[#B96545]/10 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Narrative */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Small Label */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#E8DCCB] border border-[#302B27]/10 mb-6 sm:mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#B96545] animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#302B27]">
                GET TO KNOW VUQENTRA
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.25rem] text-[#302B27] font-normal leading-[1.1] tracking-tight">
              <motion.span variants={wordVariants} className="inline-block mr-3">
                We
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-3">
                believe
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-3">
                technology
              </motion.span>
              <br className="hidden sm:inline" />
              <motion.span variants={wordVariants} className="inline-block mr-3">
                should
              </motion.span>
              <motion.span
                variants={wordVariants}
                className="inline-block italic text-[#B96545] font-normal"
              >
                move businesses forward.
              </motion.span>
            </h1>

            {/* Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-[#71645A] font-normal leading-relaxed max-w-2xl"
            >
              Vuqentra is a digital product engineering studio focused on transforming
              business challenges into thoughtful, practical and scalable software
              solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href="#philosophy"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B96545] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 no-underline"
              >
                <span>Explore Our Approach</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/80 hover:bg-white border border-[#302B27]/15 text-[#302B27] font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#B96545]" />
              </Link>
            </motion.div>

            {/* Studio Core Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-12 pt-8 border-t border-[#302B27]/10 flex flex-wrap items-center gap-6 text-xs font-mono text-[#71645A]"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
                <span className="text-[#302B27]">Product Thinking</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D5A98C]" />
                <span className="text-[#302B27]">Modern Architecture</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#873F30]" />
                <span className="text-[#302B27]">Practical Engineering</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Geometric Composition with Floating UI Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: editorialEase }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Sculptural Organic Arch Backplate */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] bg-gradient-to-b from-[#E8DCCB] via-[#FAF6F0] to-[#E8DCCB] border border-[#302B27]/12 p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.1)] flex flex-col justify-between overflow-hidden">
              {/* Background Terracotta Geometric Curves */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-gradient-to-bl from-[#B96545]/20 via-[#D5A98C]/25 to-transparent blur-xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -left-12 -bottom-12 w-56 h-56 rounded-full bg-gradient-to-tr from-[#873F30]/15 to-transparent blur-lg"
                aria-hidden="true"
              />

              {/* Top Bar: Studio Tagline & System Status */}
              <div className="flex items-center justify-between pb-4 border-b border-[#302B27]/10 z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]" />
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#302B27]">
                    STUDIO ARCHITECTURE
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#71645A] uppercase tracking-widest">
                  PRECISION v2.4
                </span>
              </div>

              {/* Central Layered Software Elements */}
              <div className="space-y-4 my-auto py-6 z-10">
                {/* Layer 1: Code Architecture Preview Card */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { y: [-2, 2, -2], transition: { repeat: Infinity, duration: 6, ease: "easeInOut" } }
                  }
                  className="p-4 rounded-2xl bg-white/95 border border-[#302B27]/10 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#71645A]">
                    <div className="flex items-center gap-1.5 text-[#B96545]">
                      <Code2 className="w-3.5 h-3.5" />
                      <span className="font-semibold text-[#302B27]">Architecture Stack</span>
                    </div>
                    <span className="text-[#873F30] font-medium">Type-Safe</span>
                  </div>
                  <div className="font-mono text-xs text-[#302B27] bg-[#FAF6F0] p-2.5 rounded-xl border border-[#302B27]/6">
                    <span className="text-[#B96545]">interface</span>{" "}
                    <span className="text-[#302B27]">BusinessSolution</span> &#123;
                    <br />
                    &nbsp;&nbsp;architecture: <span className="text-[#873F30]">&quot;Resilient&quot;</span>;
                    <br />
                    &nbsp;&nbsp;performance: <span className="text-[#873F30]">&quot;Optimal&quot;</span>;
                    <br />
                    &#125;
                  </div>
                </motion.div>

                {/* Layer 2: Floating Workflow Metrics Card */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : { y: [3, -3, 3], transition: { repeat: Infinity, duration: 5.5, ease: "easeInOut" } }
                  }
                  className="p-4 rounded-2xl bg-white/90 border border-[#302B27]/10 shadow-sm flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#E8DCCB] text-[#B96545] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-serif text-sm font-medium text-[#302B27]">
                        Operational Engine
                      </div>
                      <div className="text-[10px] font-mono text-[#71645A]">
                        Scalable Multi-Tenant Logic
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-semibold text-[#B96545]">P99 &lt; 50ms</div>
                    <div className="text-[9px] font-mono text-[#71645A]">Low Latency</div>
                  </div>
                </motion.div>

                {/* Layer 3: Database & Ecosystem Chip */}
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 border border-[#302B27]/8 text-[#302B27]">
                    <Database className="w-3.5 h-3.5 text-[#B96545]" />
                    <span>PostgreSQL &bull; Schemas</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 border border-[#302B27]/8 text-[#302B27]">
                    <Cpu className="w-3.5 h-3.5 text-[#873F30]" />
                    <span>Async Pipelines</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-[#302B27]/10 flex items-center justify-between font-mono text-[10px] text-[#71645A] z-10">
                <span>VUQENTRA &bull; PRODUCT LABS</span>
                <span>ENGINEERING IDEAS</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 pt-8 flex items-center justify-center">
          <Link
            href="#philosophy"
            className="group inline-flex items-center gap-2 font-mono text-xs text-[#71645A] hover:text-[#B96545] transition-colors"
          >
            <span>Scroll to explore</span>
            <span className="w-6 h-6 rounded-full bg-[#E8DCCB] group-hover:bg-[#B96545] group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowDown className="w-3 h-3 transition-transform group-hover:translate-y-0.5" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
