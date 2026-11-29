"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

export function SolutionsHero() {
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
                SOLUTIONS FOR EVERY BUSINESS
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.08]"
            >
              Digital Solutions for the Way{" "}
              <span className="italic font-serif text-[#B96545]">Your Business Works.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-[#71645A] font-sans leading-relaxed max-w-2xl font-normal"
            >
              We build custom software, web platforms and digital systems that solve complex business challenges,
              streamline everyday operations and help companies grow.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#business-solutions"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#302B27] text-[#F5F0E8] text-sm font-medium transition-all duration-300 hover:bg-[#873F30] hover:shadow-lg hover:shadow-[#302B27]/15 group cursor-pointer"
              >
                <span>Explore Business Solutions</span>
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

          {/* Large Hero Stage Showcase */}
          <motion.div
            variants={itemVariants}
            className="relative rounded-3xl bg-[#E8DCCB]/40 p-3 sm:p-5 md:p-7 border border-[#302B27]/10 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.12)]"
          >
            {/* Stage Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: Primary Operating System Canvas (7 cols) */}
              <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-sm overflow-hidden flex flex-col justify-between">
                {/* Simulated App Bar */}
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 bg-[#FAF7F2] border-b border-[#302B27]/8 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
                    <span className="ml-2 font-mono text-[11px] text-[#71645A]">
                      vuqentra.os/enterprise/overview
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-mono text-[10px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B96545] animate-pulse" />
                      LIVE SYNC ACTIVE
                    </span>
                  </div>
                </div>

                {/* Dashboard Main Visual */}
                <div className="p-4 sm:p-6 space-y-5">
                  {/* Top Bar with Filter & Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#302B27]/8">
                    <div>
                      <p className="text-xs uppercase font-mono tracking-wider text-[#71645A]">
                        Operations Overview
                      </p>
                      <h3 className="text-lg sm:text-xl font-serif text-[#302B27] font-semibold">
                        Integrated Business Console
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#71645A]">
                      <span className="px-2.5 py-1 rounded-lg bg-[#F5F0E8] border border-[#302B27]/8">
                        Real-time Postgres
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#E8DCCB] text-[#302B27] font-semibold">
                        Zero Downtime
                      </span>
                    </div>
                  </div>

                  {/* 3 KPI Cards */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
                      <span className="text-[10px] font-mono text-[#71645A] block uppercase">
                        Active Transactions
                      </span>
                      <span className="text-lg sm:text-2xl font-serif font-bold text-[#302B27]">
                        $248.6k
                      </span>
                      <span className="text-[10px] text-[#B96545] font-medium flex items-center gap-1 mt-0.5">
                        <Zap className="w-3 h-3" />
                        +28% MoM
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
                      <span className="text-[10px] font-mono text-[#71645A] block uppercase">
                        Workflows Synced
                      </span>
                      <span className="text-lg sm:text-2xl font-serif font-bold text-[#873F30]">
                        100%
                      </span>
                      <span className="text-[10px] text-[#71645A] block mt-0.5">
                        Automated Queue
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
                      <span className="text-[10px] font-mono text-[#71645A] block uppercase">
                        System Latency
                      </span>
                      <span className="text-lg sm:text-2xl font-serif font-bold text-[#302B27]">
                        14ms
                      </span>
                      <span className="text-[10px] text-[#B96545] font-medium block mt-0.5">
                        Edge Cache
                      </span>
                    </div>
                  </div>

                  {/* Operational Ledger Rows */}
                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#302B27]/8 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#B96545]/10 text-[#B96545] flex items-center justify-center">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#302B27]">
                            Central Inventory & Barcode Sync
                          </p>
                          <p className="text-[10px] text-[#71645A]">
                            Omnichannel POS & Web Storefront reconciled
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded text-[10px] bg-[#E8DCCB] text-[#302B27] font-semibold">
                        Automated
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#302B27]/8 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#E8DCCB] text-[#302B27] flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4 text-[#873F30]" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#302B27]">
                            Tenant Role-Based Access Control
                          </p>
                          <p className="text-[10px] text-[#71645A]">
                            Granular permission schemas & audit logging
                          </p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded text-[10px] bg-[#B96545]/15 text-[#873F30] font-semibold">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer status */}
                <div className="px-5 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-xs text-[#71645A]">
                  <span className="flex items-center gap-1.5 font-mono text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B96545]" />
                    Engineered by Vuqentra
                  </span>
                  <span className="font-semibold text-[#302B27] text-[11px]">
                    Next.js • TypeScript • PostgreSQL
                  </span>
                </div>
              </div>

              {/* Right Column: Architectural Highlights & Industry Pillows (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#302B27]/10 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
                      ARCHITECTURE PHILOSOPHY
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#B96545]" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#302B27] font-semibold leading-snug">
                    Software tailored to your exact business rules.
                  </h3>
                  <p className="text-xs sm:text-sm text-[#71645A] leading-relaxed">
                    Off-the-shelf software forces your business into someone else&apos;s mold. We build bespoke systems
                    that reflect how your team actually operates.
                  </p>

                  <div className="space-y-2 pt-1 border-t border-[#302B27]/8">
                    {[
                      "Bespoke relational data structures",
                      "Sub-second response times across devices",
                      "Automated background webhook pipelines",
                      "Direct WhatsApp and SMS integration",
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#302B27]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Supporting Card: Quick Industry Links */}
                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#302B27]/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#302B27]">
                      8 Specialized Industry Suites
                    </p>
                    <p className="text-[11px] text-[#71645A]">
                      From hospitality & real estate to SaaS & logistics.
                    </p>
                  </div>
                  <a
                    href="#industries"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#302B27] text-[#F5F0E8] text-xs font-medium hover:bg-[#873F30] transition-colors cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowDown className="w-3 h-3" />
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
