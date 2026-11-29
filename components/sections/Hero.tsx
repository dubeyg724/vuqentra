"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";
import { ArrowUpRight, ArrowDown, Code2, Globe, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { HeroVisual } from "@/components/hero/hero-visual";

const FOCUS_PILLARS = [
  {
    icon: Code2,
    label: "Custom SaaS & Apps",
    detail: "Operational portals & APIs",
  },
  {
    icon: Globe,
    label: "WordPress & WooCommerce",
    detail: "Bespoke themes & extensions",
  },
  {
    icon: ShoppingBag,
    label: "Ecommerce & POS",
    detail: "Storefronts & billing systems",
  },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1 } : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.03,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: editorialEase,
      },
    },
  };

  const headlineVariants: Variants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.68,
        ease: editorialEase,
      },
    },
  };

  return (
    <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-28 overflow-hidden bg-ivory bg-grid-pattern">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column: Editorial Headline, Primary Action & Capabilities */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            {/* Studio Eyebrow Pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-paper border border-ink-subtle mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span className="text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-terracotta-accessible">
                Software &amp; Digital Product Studio
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={headlineVariants}
              className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-normal tracking-tight text-espresso-ink leading-[1.09]"
            >
              Software, websites, and ecommerce{" "}
              <span className="italic text-terracotta-accent font-normal">
                built around your business.
              </span>
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-ink-muted leading-relaxed font-normal max-w-xl"
            >
              Vuqentra designs and builds custom software, SaaS products, WordPress and
              WooCommerce websites, and ecommerce experiences for growing businesses.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <Link
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-sm hover:shadow-md no-underline hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full btn-espresso-outline font-mono text-xs font-semibold tracking-wider uppercase no-underline hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
              >
                <span className="w-5 h-5 rounded-full bg-sand flex items-center justify-center text-espresso-ink group-hover-bg-terracotta transition-colors">
                  <ArrowDown className="w-3 h-3 transition-transform group-hover:translate-y-0.5" />
                </span>
                <span>Explore our work</span>
              </Link>
            </motion.div>

            {/* Three-Pillar Capability Summary Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-9 pt-6 border-t border-ink-subtle w-full grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.label} className="space-y-1">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-espresso-ink">
                      <Icon className="w-3.5 h-3.5 text-terracotta-accessible shrink-0" />
                      <span>{pillar.label}</span>
                    </div>
                    <p className="text-xs text-ink-muted leading-snug">{pillar.detail}</p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Product Suite Preview */}
          <div className="lg:col-span-7 w-full">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
