"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Globe, Layers, ShoppingBag, Smartphone } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";
import { EcommerceMockup, CorporateMockup } from "./website-mockups";

export function ServicesHero() {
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
        className="pointer-events-none absolute -top-32 right-1/4 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#B96545]/15 via-[#D5A98C]/20 to-[#E8DCCB]/40 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#E8DCCB]/50 via-[#B96545]/10 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Content */}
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
                WHAT WE DO
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.25rem] text-[#302B27] font-normal leading-[1.1] tracking-tight">
              <motion.span variants={wordVariants} className="inline-block mr-3">
                From
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-3">
                Websites
              </motion.span>
              <br className="hidden sm:inline" />
              <motion.span variants={wordVariants} className="inline-block mr-3">
                to
              </motion.span>
              <motion.span
                variants={wordVariants}
                className="inline-block italic text-[#B96545] font-normal"
              >
                Powerful Digital Products.
              </motion.span>
            </h1>

            {/* Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-[#71645A] font-normal leading-relaxed max-w-2xl"
            >
              Whether you need a professional business website, an online store or a
              custom software platform, we bring your ideas to life through thoughtful
              design and reliable engineering.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B96545] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 no-underline"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#website-development"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/80 hover:bg-white border border-[#302B27]/15 text-[#302B27] font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                <span>Explore Our Services</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5 text-[#B96545]" />
              </Link>
            </motion.div>

            {/* Core Spectrum Matrix */}
            <motion.div
              variants={itemVariants}
              className="mt-12 pt-8 border-t border-[#302B27]/10 flex flex-wrap items-center gap-6 text-xs font-mono text-[#71645A]"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#B96545]" />
                <span className="text-[#302B27]">Business Websites</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-3.5 h-3.5 text-[#D5A98C]" />
                <span className="text-[#302B27]">E-Commerce Stores</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#873F30]" />
                <span className="text-[#302B27]">Custom SaaS &amp; POS</span>
              </div>
              <div className="flex items-center gap-2">
                <Smartphone className="w-3.5 h-3.5 text-[#B96545]" />
                <span className="text-[#302B27]">Mobile UI/UX</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Multi-Layered Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: editorialEase }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Primary Desktop Container */}
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl bg-[#FAF6F0] border border-[#302B27]/12 p-3 sm:p-4 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.12)]">
              <CorporateMockup />

              {/* Overlapping E-commerce Phone Mockup */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [4, -4, 4], transition: { repeat: Infinity, duration: 6, ease: "easeInOut" } }
                }
                className="hidden sm:block absolute -right-6 -bottom-8 w-56 aspect-[9/13] rounded-2xl p-2 bg-[#1F1D1A] shadow-2xl border border-[#302B27]/40 z-20"
              >
                <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                  <EcommerceMockup />
                </div>
              </motion.div>

              {/* Floating Technology Badge */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [-3, 3, -3], transition: { repeat: Infinity, duration: 5.5, ease: "easeInOut" } }
                }
                className="absolute -top-5 -left-4 hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#302B27]/10 shadow-md text-xs font-mono text-[#302B27] z-30"
              >
                <span className="w-2 h-2 rounded-full bg-[#B96545] animate-pulse" />
                <span>Next.js &bull; WordPress &bull; Custom</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
