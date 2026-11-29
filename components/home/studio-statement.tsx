"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

export function StudioStatement() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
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
    <section id="studio" className="py-20 sm:py-28 bg-ivory border-t border-ink-subtle select-none overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Short Philosophy Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-6 space-y-5"
          >
            <motion.span
              variants={itemVariants}
              className="text-[11px] font-mono tracking-[0.22em] uppercase text-terracotta-accessible block font-semibold"
            >
              STUDIO ETHOS
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-ink leading-[1.16] tracking-tight"
            >
              &ldquo;Software is not decoration.{" "}
              <span className="italic text-terracotta-accent">It&apos;s how things work.&rdquo;</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl font-normal"
            >
              We work directly with founders and business teams to design practical software, websites, and commerce systems built to last.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-espresso-ink hover-terracotta transition-colors no-underline"
              >
                <span>Learn more about Vuqentra</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Studio Space Photograph */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 24 }
              }
              whileInView={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, ease: editorialEase }}
              className="group relative aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-ink-subtle bg-sand"
            >
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                alt="Vuqentra Digital Product Engineering Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(26, 23, 21, 0.35), transparent)" }}
              />
              <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 z-10 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-espresso-ink font-medium shadow-xs">
                Vuqentra Studio &bull; Engineering &amp; Product Design
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
