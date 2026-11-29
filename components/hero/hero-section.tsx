"use client";

import React from "react";
import { motion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroVisual } from "./hero-visual";

export function HeroSection() {
  // Stagger animation container
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-28 lg:pt-16 lg:pb-32 overflow-hidden bg-grid-pattern">
      {/* Editorial subtle light gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#D5A98C]/25 via-[#E8DCCB]/30 to-[#B96545]/12 opacity-60 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <Container size="wide">
        {/* Two-Column Responsive Desktop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Editorial Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 xl:col-span-5 flex flex-col items-start text-left"
          >
            {/* Status & Intro Label */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5 mb-5 sm:mb-6"
            >
              {/* Availability Status Indicator */}
              <Badge variant="status" pulse>
                Available for new projects
              </Badge>

              <span className="text-[#302B27]/30 text-xs">•</span>

              {/* Introductory Label */}
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#B96545]">
                Software Development &amp; Digital Engineering
              </span>
            </motion.div>

            {/* Main Editorial Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl xl:text-6xl font-normal tracking-tight text-[#302B27] leading-[1.12]"
            >
              Turning Ambitious Ideas{" "}
              <span className="italic text-[#B96545]">Into Powerful</span>{" "}
              Digital Products.
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg text-[#71645A] leading-relaxed font-normal max-w-xl"
            >
              We design, develop and scale digital solutions that help businesses
              innovate, operate smarter and grow faster.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <Button
                variant="primary"
                size="lg"
                href="#contact"
                withArrow
                arrowType="up-right"
                className="shadow-md hover:shadow-lg !px-7 no-underline"
              >
                Start a Project
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#work"
                withArrow
                arrowType="right"
                className="!px-7 no-underline"
              >
                Explore Our Work
              </Button>
            </motion.div>

            {/* Micro-Proof Row */}
            <motion.div
              variants={itemVariants}
              className="mt-10 pt-6 border-t border-[#302B27]/10 flex flex-wrap items-center gap-5 text-xs text-[#71645A] font-mono"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
                <span className="text-[#302B27]">Enterprise Architecture</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D5A98C]" />
                <span className="text-[#302B27]">Zero-Downtime Scaling</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
                <span className="text-[#302B27]">Type-Safe Delivery</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Dashboard Visual Mockup */}
          <div className="lg:col-span-7 xl:col-span-7 w-full">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
