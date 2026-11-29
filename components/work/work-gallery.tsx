"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { WORK_PROJECTS, PORTFOLIO_FILTERS, type WorkProject } from "@/data/work-data";
import { ProjectMockupDispatcher } from "./project-mockup-dispatcher";

export function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const filteredProjects = WORK_PROJECTS.filter((project) => {
    if (activeFilter === "all") return true;
    if (project.filterCategory === activeFilter) return true;
    if (project.secondaryFilters?.includes(activeFilter as WorkProject["filterCategory"])) {
      return true;
    }
    return false;
  });

  return (
    <section id="portfolio-grid" className="py-20 md:py-28 lg:py-36 bg-[#FAF7F2] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Header & Filter Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4 border-b border-[#302B27]/8">
            <div className="max-w-2xl space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#B96545]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                  FEATURED WORK &amp; CONCEPTS
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
                Selected Digital Projects &amp;{" "}
                <span className="italic font-serif text-[#B96545]">Software Systems.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#71645A] font-sans leading-relaxed">
                A showcase of illustrative architectural prototypes, digital flagships, and web applications
                engineered to demonstrate Vuqentra&apos;s product development capabilities.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {PORTFOLIO_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono font-medium transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#302B27] text-[#F5F0E8] shadow-sm"
                        : "bg-[#FFFFFF] text-[#71645A] border border-[#302B27]/10 hover:border-[#302B27]/25 hover:text-[#302B27]"
                    }`}
                  >
                    <span>{filter.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeFilterIndicator"
                        className="absolute inset-0 rounded-full border-2 border-[#B96545] pointer-events-none"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetrical Project Grid */}
          <motion.div
            layout={!shouldReduceMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isLarge = project.cardSpan === "large";
                const colSpanClass = isLarge
                  ? "lg:col-span-12"
                  : "lg:col-span-6";

                return (
                  <motion.div
                    key={project.slug}
                    layout={!shouldReduceMotion}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : idx * 0.05,
                      ease: editorialEase,
                    }}
                    className={`${colSpanClass} flex flex-col`}
                  >
                    <div className="group h-full rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#B96545]/40 hover:shadow-[0_20px_45px_-12px_rgba(48,43,39,0.09)]">
                      {/* Top Meta Bar */}
                      <div className="flex items-center justify-between pb-4 border-b border-[#302B27]/8">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#B96545] px-2.5 py-0.5 rounded-full bg-[#B96545]/10">
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#302B27]/6">
                            {project.badge}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#873F30] font-semibold bg-[#873F30]/10 px-2.5 py-0.5 rounded-full">
                          Concept Prototype
                        </span>
                      </div>

                      {/* Content & Visual Split */}
                      <div
                        className={`py-6 ${
                          isLarge
                            ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                            : "space-y-6 flex-1 flex flex-col justify-between"
                        }`}
                      >
                        {/* Information Section */}
                        <div className={isLarge ? "lg:col-span-5 space-y-4" : "space-y-3"}>
                          <span className="font-mono text-xs text-[#873F30] font-semibold block">
                            {project.category}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-[#302B27] group-hover:text-[#B96545] transition-colors leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#71645A] leading-relaxed">
                            {project.description}
                          </p>

                          {/* Tech Tags */}
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FAF7F2] text-[#302B27] border border-[#302B27]/8"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Visual Canvas */}
                        <div
                          className={`w-full overflow-hidden transition-transform duration-500 group-hover:scale-[1.01] ${
                            isLarge
                              ? "lg:col-span-7 h-[340px] sm:h-[400px]"
                              : "h-[300px] sm:h-[340px]"
                          }`}
                        >
                          <ProjectMockupDispatcher mockupKey={project.mockupKey} />
                        </div>
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="pt-4 border-t border-[#302B27]/8 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-[#71645A]">
                          {project.attribution}
                        </span>
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#302B27] group-hover:text-[#B96545] transition-colors"
                        >
                          <span>Explore Concept</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
