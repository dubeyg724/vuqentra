"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { WORK_PROJECTS } from "@/data/work-data";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { ProjectMockupDispatcher } from "./project-mockup-dispatcher";

export function SelectedExperience() {
  const experienceItems = WORK_PROJECTS.filter(
    (item) => item.archiveSection === "experience"
  );

  return (
    <section className="py-20 sm:py-28 bg-[#F5EFE6] border-y border-[rgba(26,23,21,0.08)]">
      <Container size="wide">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-6 space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
                  Industry Experience
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-[1.1]">
                Selected Project Experience
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-[#5C544D] leading-relaxed max-w-xl lg:ml-auto">
                Practical experience across business applications, digital platforms, and
                industry-specific solutions.
              </p>
            </div>
          </div>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7"
        >
          {experienceItems.map((item) => (
            <StaggerItem key={item.slug} className="flex">
              <article className="group w-full rounded-[20px] bg-white border border-[rgba(26,23,21,0.1)] p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_32px_-16px_rgba(26,23,21,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/45">
                <div className="space-y-4">
                  {/* Label Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)] px-2.5 py-0.5 text-[10px] font-medium text-[#1A1715]">
                      {item.statusLabel}
                    </span>
                  </div>

                  {/* Realistic UI Mockup Frame */}
                  <div className="rounded-xl border border-[rgba(26,23,21,0.08)] overflow-hidden h-[230px] transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                    <ProjectMockupDispatcher mockupKey={item.mockupKey} />
                  </div>

                  {/* Copy */}
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#1A1715] group-hover:text-[#B34A24] transition-colors">
                      <Link href={`/work/${item.slug}`} className="no-underline text-inherit">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#5C544D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[rgba(26,23,21,0.08)] flex items-center justify-between">
                  <span className="text-[11px] text-[#5C544D]">
                    {item.technologies.slice(0, 2).join(" • ")}
                  </span>
                  <Link
                    href={`/work/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline"
                  >
                    <span>View project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
