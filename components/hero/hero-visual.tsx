"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EDITORIAL_EASE } from "@/components/ui/reveal";

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [14, -18]);

  return (
    <div ref={containerRef} className="relative w-full select-none">
      <motion.div
        initial={{
          opacity: 0,
          scale: shouldReduceMotion ? 1 : 0.97,
          y: shouldReduceMotion ? 0 : 20,
        }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
        style={{ y: shouldReduceMotion ? 0 : parallaxY }}
        className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden"
      >
        <Image
          src="/images/hero-bookitstays-studio.jpg"
          alt="BookItStays property management dashboard displayed on a MacBook Pro on a warm travertine shelf beside a ceramic olive vase"
          fill
          priority
          quality={92}
          sizes="(max-width: 1024px) 100vw, 820px"
          className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.015]"
        />

        {/* Soft seamless blend into #FBF8F3 hero background */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to right, #FBF8F3 0%, transparent 10%, transparent 92%, #FBF8F3 100%), linear-gradient(to bottom, #FBF8F3 0%, transparent 12%, transparent 94%, #FBF8F3 100%)",
          }}
        />
      </motion.div>
    </div>
  );
}
