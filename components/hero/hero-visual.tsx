"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ProductSuiteMockup } from "./product-suite-mockup";

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative w-full select-none">
      {/* Layered Warm Sand & Paper Architectural Frame */}
      <div
        className="pointer-events-none absolute -inset-3 sm:-inset-5 rounded-[28px] bg-sand border border-ink-subtle -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-3 -right-3 w-28 h-28 rounded-3xl bg-paper border border-ink-subtle hidden sm:block -z-20"
        aria-hidden="true"
      />

      {/* Coherent Interactive Product Showcase */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.14, ease: editorialEase }}
        className="relative z-10"
      >
        <ProductSuiteMockup />
      </motion.div>
    </div>
  );
}
