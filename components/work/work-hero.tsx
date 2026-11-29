"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles, Smartphone, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

export function WorkHero() {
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

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 lg:pt-24 lg:pb-36 bg-[#F5F0E8] overflow-hidden select-none">
      {/* Background Sculptural Terracotta Aura */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#B96545]/15 via-[#D5A98C]/20 to-[#E8DCCB]/40 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#E8DCCB]/50 via-[#B96545]/10 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12 md:space-y-16"
        >
          {/* Top Editorial Header */}
          <div className="max-w-4xl space-y-6">
            <motion.div variants={itemVariants} className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                OUR CREATIVE PORTFOLIO
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.08]"
            >
              Ideas Made Digital.{" "}
              <span className="italic font-serif text-[#B96545]">
                Experiences Made Meaningful.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-[#71645A] font-sans leading-relaxed max-w-2xl font-normal"
            >
              Explore the kinds of websites, applications and digital platforms we design and engineer
              to solve real-world business challenges.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#portfolio-grid"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#302B27] text-[#F5F0E8] text-sm font-medium transition-all duration-300 hover:bg-[#873F30] hover:shadow-lg hover:shadow-[#302B27]/15 group cursor-pointer"
              >
                <span>Browse Selected Work</span>
                <ArrowDown className="w-4 h-4 text-[#D5A98C] transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/70 backdrop-blur-sm border border-[#302B27]/15 text-[#302B27] text-sm font-medium transition-all duration-300 hover:bg-[#E8DCCB]/60 hover:border-[#302B27]/30 group"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#B96545] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </div>

          {/* Overlapping Hero Showcase Composition */}
          <motion.div
            variants={itemVariants}
            className="relative rounded-3xl bg-[#E8DCCB]/40 p-4 sm:p-6 md:p-8 border border-[#302B27]/10 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.12)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Primary Desktop Canvas (8 cols) */}
              <div className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-md overflow-hidden">
                {/* Browser Chrome Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#FAF7F2] border-b border-[#302B27]/8 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
                    <span className="ml-2 font-mono text-[11px] text-[#71645A]">
                      vuqentra.studio/portfolio/showcase
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-mono text-[10px] font-semibold">
                    ENGINEERED CONCEPTS
                  </span>
                </div>

                {/* Dashboard Viewport */}
                <div className="p-5 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-[#302B27]/8">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#B96545] font-semibold">
                        FEATURED SHOWCASE
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif text-[#302B27] font-semibold">
                        High-Performance Digital Flagships
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#71645A]">
                      <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#302B27]/8">
                        Next.js 16
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#E8DCCB] text-[#302B27] font-semibold">
                        Sub-Second
                      </span>
                    </div>
                  </div>

                  {/* Visual Preview Split */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 space-y-2">
                      <span className="text-[10px] font-mono text-[#873F30] font-semibold">
                        E-COMMERCE &amp; RETAIL
                      </span>
                      <h4 className="font-serif text-base font-semibold text-[#302B27]">
                        Artisanal Commerce Store
                      </h4>
                      <p className="text-xs text-[#71645A] leading-relaxed">
                        Curated product storytelling, edge-cached catalogs, and single-click Stripe checkout.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 space-y-2">
                      <span className="text-[10px] font-mono text-[#B96545] font-semibold">
                        CLOUD SAAS &amp; OPERATIONS
                      </span>
                      <h4 className="font-serif text-base font-semibold text-[#302B27]">
                        Multi-Tenant Platform
                      </h4>
                      <p className="text-xs text-[#71645A] leading-relaxed">
                        Strict database schema isolation, role permissions, and recurring billing metering.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Bar */}
                <div className="px-5 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-xs text-[#71645A]">
                  <span className="flex items-center gap-1.5 font-mono text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B96545]" />
                    Bespoke UI/UX &amp; Resilient Engineering
                  </span>
                  <span className="font-semibold text-[#302B27] text-[11px]">
                    Explore 7 Illustrative Concepts Below
                  </span>
                </div>
              </div>

              {/* Overlapping Mobile Device & Quick Pills (4 cols) */}
              <div className="lg:col-span-4 space-y-4">
                {/* Mobile Preview Frame */}
                <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#302B27]/10 shadow-sm space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#B96545] font-semibold flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5" />
                      Mobile Responsive
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#B96545]" />
                  </div>
                  <h4 className="font-serif text-base sm:text-lg text-[#302B27] font-semibold">
                    Flawless Touch Experiences
                  </h4>
                  <p className="text-xs text-[#71645A] leading-relaxed">
                    Every web application and storefront is engineered to perform smoothly on mobile screens,
                    tablets, and high-density retina displays.
                  </p>
                  <div className="space-y-1.5 pt-1 text-xs text-[#302B27]">
                    {[
                      "Touch-first billing & checkout flows",
                      "Sub-second client-side hydration",
                      "Adaptive responsive layouts",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Scope Pill */}
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#302B27]/10 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-[#873F30] font-semibold uppercase">
                      PORTFOLIO SCOPE
                    </span>
                    <p className="text-xs font-serif font-semibold text-[#302B27]">
                      Websites • SaaS • POS • Apps
                    </p>
                  </div>
                  <a
                    href="#portfolio-grid"
                    className="p-2 rounded-full bg-[#302B27] text-[#F5F0E8] hover:bg-[#873F30] transition-colors cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
