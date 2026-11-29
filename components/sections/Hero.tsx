"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Link from "next/link";
import { HeroVisual } from "@/components/hero/hero-visual";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Consistent editorial animation easing
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  // Stagger container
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
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: editorialEase,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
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
    <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-28 overflow-hidden bg-ivory bg-grid-pattern">
      <Container size="wide">
        {/* Two-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-12 items-center">
          {/* Left Column: Editorial Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            {/* Clean Studio Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 mb-5 sm:mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span className="text-[11px] font-mono font-semibold tracking-[0.22em] uppercase text-terracotta-accessible">
                SOFTWARE &amp; DIGITAL PRODUCT STUDIO
              </span>
            </motion.div>

            {/* Staggered Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-normal tracking-tight text-espresso-ink leading-[1.12]">
              <motion.span variants={wordVariants} className="inline-block mr-2">
                Software,
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-2">
                websites,
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-2">
                and
              </motion.span>
              <motion.span variants={wordVariants} className="inline-block mr-3">
                ecommerce
              </motion.span>
              <br className="hidden sm:inline" />
              <motion.span
                variants={wordVariants}
                className="inline-block italic text-terracotta-accent font-normal"
              >
                built around your business.
              </motion.span>
            </h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-ink-muted leading-relaxed font-normal max-w-xl"
            >
              Vuqentra designs and builds custom software, SaaS products, WordPress and WooCommerce websites, and ecommerce experiences for growing businesses.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-sm hover:shadow-md no-underline hover:-translate-y-0.5"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full btn-espresso-outline font-mono text-xs font-semibold tracking-wider uppercase no-underline hover:-translate-y-0.5"
              >
                <span className="w-5 h-5 rounded-full bg-sand flex items-center justify-center text-espresso-ink group-hover-bg-terracotta transition-colors">
                  <ArrowDown className="w-3 h-3 transition-transform group-hover:translate-y-0.5" />
                </span>
                <span>Explore our work</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Single Coherent Showcase */}
          <div className="lg:col-span-7 w-full">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
