"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

export function ServicesCta() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="bg-[#1F1D1A] text-[#F5F0E8] py-24 sm:py-32 relative overflow-hidden select-none border-b border-[#F5F0E8]/10">
      {/* Background warm terracotta glow */}
      <div
        className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#B96545]/15 rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-10 -bottom-20 w-[400px] h-[400px] bg-[#D5A98C]/10 rounded-full blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: editorialEase }}
          className="max-w-4xl mx-auto text-center space-y-8 flex flex-col items-center"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#D5A98C] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B96545] animate-pulse" />
            <span>LET&apos;S WORK TOGETHER</span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-normal leading-[1.12] tracking-tight text-[#F5F0E8]">
            Have Something in Mind? <br />
            <span className="italic text-[#D5A98C]">Let&apos;s Build It.</span>
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg lg:text-xl text-[#F5F0E8]/80 leading-relaxed max-w-2xl font-normal">
            Tell us what your business needs. We&apos;ll help you find the right
            digital solution &mdash; from a high-converting website to a scalable
            custom software platform.
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            {/* Primary CTA navigating to project inquiry form */}
            <Link
              href="/#contact"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B96545] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 no-underline"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Secondary CTA navigating to selected work */}
            <Link
              href="/#expertise"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#F5F0E8] font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 no-underline"
            >
              <span>Explore Selected Solutions</span>
            </Link>
          </div>

          {/* Direct WhatsApp Channel Link */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-3 text-xs font-mono text-[#D5A98C]">
            <MessageSquare className="w-4 h-4 text-[#B96545]" />
            <span>Direct Chat:</span>
            <a
              href="https://wa.me/919179176239"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F0E8] hover:text-[#B96545] transition-colors underline decoration-[#B96545] underline-offset-4"
            >
              WhatsApp +91 91791 76239
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
