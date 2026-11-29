"use client";

import React from "react";
import Image from "next/image";
import { Compass, Lightbulb, Wrench } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/ui/container";

export function AboutPhilosophy() {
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

  const triad = [
    {
      num: "01",
      icon: Lightbulb,
      title: "Product Thinking",
      desc: "Aligning software capabilities directly with real commercial outcomes.",
    },
    {
      num: "02",
      icon: Compass,
      title: "Thoughtful Design",
      desc: "Creating intuitive interfaces that make complex tasks feel natural.",
    },
    {
      num: "03",
      icon: Wrench,
      title: "Modern Engineering",
      desc: "Building clean, maintainable systems that scale reliably over time.",
    },
  ];

  return (
    <section
      id="philosophy"
      className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/40 border-t border-[#302B27]/10 relative overflow-hidden select-none"
    >
      <Container size="wide">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-4xl mb-16 sm:mb-20 space-y-6"
        >
          {/* Small Label */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
              OUR PHILOSOPHY
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-[#302B27] font-normal leading-[1.15] tracking-tight"
          >
            Software is not just about writing code.{" "}
            <span className="italic text-[#B96545]">
              It&apos;s about making things work better.
            </span>
          </motion.h2>

          {/* Supporting Narrative */}
          <motion.div variants={itemVariants} className="space-y-4 max-w-3xl pt-2">
            <p className="text-base sm:text-lg text-[#71645A] leading-relaxed font-normal">
              We believe meaningful software begins with understanding people, processes
              and business challenges.
            </p>
            <p className="text-base sm:text-lg text-[#71645A] leading-relaxed font-normal">
              Our approach combines product thinking, thoughtful design and modern
              engineering to create solutions that make everyday business operations simpler
              and more effective.
            </p>
          </motion.div>
        </motion.div>

        {/* Spacious Editorial Split: Artistic Studio Composition & The Philosophy Triad */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Artistic Studio Visual with Image Clipping Reveal */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 30 }
            }
            whileInView={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, ease: editorialEase }}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-[#FAF6F0] border border-[#302B27]/12 shadow-lg aspect-[4/3] sm:aspect-[16/11] group"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
              alt="Vuqentra Creative Engineering Environment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#302B27]/40 via-transparent to-transparent pointer-events-none" />

            {/* Inset Label Pill */}
            <div className="absolute bottom-5 left-5 z-10 px-4 py-2 rounded-full bg-white/92 backdrop-blur-md border border-[#302B27]/10 text-xs font-mono text-[#302B27] shadow-xs">
              Studio Methodology &bull; Purposeful Craft
            </div>
          </motion.div>

          {/* Right Column: Triad of Pillars in Editorial Stack */}
          <div className="lg:col-span-6 space-y-4">
            {triad.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : idx * 0.12,
                    ease: editorialEase,
                  }}
                  className="p-6 sm:p-7 rounded-2xl bg-white/90 border border-[#302B27]/10 hover:border-[#B96545]/40 hover:-translate-y-1 transition-all duration-300 shadow-xs flex items-start gap-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8DCCB] text-[#B96545] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#D5A98C]">
                        {pillar.num}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#302B27]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#71645A] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
