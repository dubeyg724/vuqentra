"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import {
  PORTFOLIO_FILTERS,
  WORK_PROJECTS,
  isPreviewableProduct,
  type WorkFilterKey,
  type WorkProject,
} from "@/data/work-data";
import { EDITORIAL_EASE, Reveal } from "@/components/ui/reveal";
import { ProjectMockupDispatcher } from "./project-mockup-dispatcher";

function ProjectStatusBadge({ status }: { status: WorkProject["statusLabel"] }) {
  if (status === "In development") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] px-3 py-1 text-[11px] font-medium text-[#B34A24] shrink-0">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" aria-hidden="true" />
        {status}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)] px-3 py-1 text-[11px] font-medium text-[#5C544D] shrink-0">
      {status}
    </span>
  );
}

export function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState<WorkFilterKey>("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = WORK_PROJECTS.filter((project) => {
    if (activeFilter === "all") {
      return project.archiveSection === "main";
    }
    if (project.filterCategory === activeFilter) return true;
    return Boolean(project.secondaryFilters?.includes(activeFilter));
  });

  return (
    <section
      id="portfolio-grid"
      className="scroll-mt-24 below-fold-section py-14 sm:py-20 lg:py-24 bg-[#FBF8F3]"
    >
      <Container size="wide">
        <div className="space-y-12">
          {/* Horizontal Category Filter Bar */}
          <Reveal>
            <div className="pb-6 border-b border-[rgba(26,23,21,0.1)]">
              <div
                className="flex items-center gap-2.5 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {PORTFOLIO_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`relative shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24] ${
                        isActive
                          ? "text-white"
                          : "bg-white text-[#1A1715]/75 border border-[rgba(26,23,21,0.12)] hover:bg-[#F8F4EC] hover:border-[#C85A32]/45 hover:text-[#1A1715]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workFilterPill"
                          className="absolute inset-0 rounded-full bg-[#C85A32] shadow-[0_6px_16px_-6px_rgba(200,90,50,0.4)]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                            duration: shouldReduceMotion ? 0 : undefined,
                          }}
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Main Curated Project Grid */}
          <motion.div
            layout={!shouldReduceMotion}
            className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const isWide =
                  activeFilter === "all" && project.cardSpan === "large";
                const canPreview = isPreviewableProduct(project.slug);

                if (isWide) {
                  return (
                    <motion.div
                      key={project.slug}
                      layout={!shouldReduceMotion}
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                      className="lg:col-span-12"
                    >
                      <article className="group rounded-[20px] bg-white border border-[rgba(26,23,21,0.1)] p-6 sm:p-8 lg:p-10 shadow-[0_14px_40px_-18px_rgba(26,23,21,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/45">
                        <div
                          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                            idx % 2 === 1 ? "" : ""
                          }`}
                        >
                          {/* Copy Side */}
                          <div
                            className={`lg:col-span-5 space-y-5 ${
                              idx % 2 === 1 ? "lg:order-2" : ""
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
                                {project.category}
                              </span>
                              <ProjectStatusBadge status={project.statusLabel} />
                            </div>

                            <div className="space-y-3">
                              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#1A1715]">
                                {canPreview ? (
                                  <Link
                                    href={`/work/${project.slug}`}
                                    className="no-underline text-inherit hover:text-[#B34A24] transition-colors"
                                  >
                                    {project.title}
                                  </Link>
                                ) : (
                                  project.title
                                )}
                              </h2>
                              <p className="text-sm sm:text-[15px] text-[#5C544D] leading-relaxed">
                                {project.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 rounded-full bg-[#F8F4EC] border border-[rgba(26,23,21,0.08)] text-[11px] text-[#1A1715]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {canPreview && (
                              <div className="pt-2">
                                <Link
                                  href={`/work/${project.slug}`}
                                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline"
                                >
                                  <span>View project</span>
                                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                                </Link>
                              </div>
                            )}
                          </div>

                          {/* Preview Frame Side */}
                          <div
                            className={`lg:col-span-7 ${
                              idx % 2 === 1 ? "lg:order-1" : ""
                            }`}
                          >
                            <div className="rounded-2xl border border-[rgba(26,23,21,0.08)] overflow-hidden h-[300px] sm:h-[340px] transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                              <ProjectMockupDispatcher mockupKey={project.mockupKey} />
                            </div>
                          </div>
                        </div>
                      </article>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={project.slug}
                    layout={!shouldReduceMotion}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.48,
                      delay: shouldReduceMotion ? 0 : idx * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className="lg:col-span-6 flex"
                  >
                    <article className="group w-full rounded-[20px] bg-white border border-[rgba(26,23,21,0.1)] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-[0_14px_40px_-18px_rgba(26,23,21,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/45">
                      <div className="space-y-5">
                        {/* Meta Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
                            {project.category}
                          </span>
                          <ProjectStatusBadge status={project.statusLabel} />
                        </div>

                        {/* Device / UI Frame */}
                        <div className="rounded-2xl border border-[rgba(26,23,21,0.08)] overflow-hidden h-[270px] sm:h-[300px] transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                          <ProjectMockupDispatcher mockupKey={project.mockupKey} />
                        </div>

                        {/* Copy */}
                        <div className="space-y-2">
                          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-normal tracking-tight text-[#1A1715]">
                            {canPreview ? (
                              <Link
                                href={`/work/${project.slug}`}
                                className="no-underline text-inherit hover:text-[#B34A24] transition-colors"
                              >
                                {project.title}
                              </Link>
                            ) : (
                              project.title
                            )}
                          </h2>
                          <p className="text-sm text-[#5C544D] leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      {/* Footer Tags + Action */}
                      <div className="pt-4 border-t border-[rgba(26,23,21,0.08)] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-full bg-[#F8F4EC] border border-[rgba(26,23,21,0.08)] text-[10px] text-[#5C544D]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {canPreview && (
                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline"
                          >
                            <span>View project</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </article>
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
