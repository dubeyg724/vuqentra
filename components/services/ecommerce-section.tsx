"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { ECOMMERCE_CAPABILITIES } from "@/data/services-data";
import { EcommerceMockup } from "./website-mockups";

export function EcommerceSection() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/10 relative overflow-hidden select-none">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Visual Online Store Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: editorialEase }}
            className="lg:col-span-6 relative flex items-center justify-center order-2 lg:order-1"
          >
            {/* Desktop Store Mockup */}
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl bg-white border border-[#302B27]/12 p-3 sm:p-4 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.1)]">
              <EcommerceMockup />

              {/* Floating Mobile Storefront Preview */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [3, -3, 3], transition: { repeat: Infinity, duration: 5.5, ease: "easeInOut" } }
                }
                className="hidden sm:block absolute -right-6 -bottom-6 w-48 aspect-[9/14] rounded-2xl p-2 bg-[#1F1D1A] shadow-2xl border border-[#302B27]/40 z-20"
              >
                <div className="w-full h-full rounded-xl overflow-hidden bg-white p-2.5 space-y-2 text-[10px]">
                  <div className="flex justify-between items-center pb-1 border-b border-[#302B27]/8">
                    <span className="font-serif font-bold text-[#302B27]">Checkout</span>
                    <span className="text-[#B96545] font-mono text-[9px]">SSL 256-bit</span>
                  </div>
                  <div className="p-2 rounded-lg bg-[#FAF6F0] space-y-1">
                    <div className="text-[9px] text-[#71645A]">Order Total (2 items)</div>
                    <div className="font-mono font-bold text-xs text-[#302B27]">$110.00</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[#B96545] text-white text-center font-mono text-[9px] font-semibold">
                    Pay via UPI / Card
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="lg:col-span-6 space-y-6 order-1 lg:order-2"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
                E-COMMERCE DEVELOPMENT
              </span>
              <span className="w-8 h-px bg-[#B96545]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.14] tracking-tight">
              Turn Your Products Into{" "}
              <span className="italic text-[#B96545]">Online Experiences.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#71645A] leading-relaxed font-normal">
              We build online stores that make it easy for customers to discover products,
              shop securely and complete purchases. Whether launching a curated boutique
              catalog or scaling a multi-category merchant storefront, our engineering
              focuses on speed, reliability, and high conversion.
            </p>

            {/* Core Capabilities List */}
            <div className="space-y-3 pt-2">
              {ECOMMERCE_CAPABILITIES.map((cap) => (
                <div key={cap.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif font-medium text-sm text-[#302B27]">
                      {cap.title}:{" "}
                    </span>
                    <span className="text-xs text-[#71645A] leading-relaxed">
                      {cap.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/#contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B96545] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 no-underline"
              >
                <span>Build Your Online Store</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
