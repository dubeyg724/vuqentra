"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ProductSuiteMockup } from "./product-suite-mockup";

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative w-full select-none">
      {/* Subtle warm sand backdrop */}
      <div
        className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-3xl bg-sand opacity-75 -z-10"
        aria-hidden="true"
      />

      {/* Single Coherent Product Showcase Container */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: editorialEase }}
        className="relative z-10"
      >
        <ProductSuiteMockup />
      </motion.div>
    </div>
  );
}
