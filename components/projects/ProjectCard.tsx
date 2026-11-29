"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isReversed = index % 2 === 1;

  return (
    <article className="group relative rounded-2xl bg-white border border-[#302B27]/10 hover:border-[#B96545]/40 shadow-[0_4px_24px_-4px_rgba(48,43,39,0.04)] hover:shadow-[0_20px_45px_-12px_rgba(48,43,39,0.1)] transition-all duration-300 overflow-hidden">
      <div
        className={`flex flex-col lg:items-center ${
          isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* Visual Mockup Column (approx 55% width on desktop) */}
        <div className="w-full lg:w-[54%] p-5 sm:p-7 lg:p-9 bg-[#E8DCCB]/25 border-b lg:border-b-0 lg:border-r border-[#302B27]/8 flex items-center justify-center">
          <div className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]">
            <ProjectVisual mockupType={project.mockupType} title={project.title} />
          </div>
        </div>

        {/* Narrative & Details Column (approx 46% width on desktop) */}
        <div className="w-full lg:w-[46%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Category and Attribution Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#B96545]/10 border border-[#B96545]/20 text-[#B96545] text-[11px] font-semibold tracking-wider uppercase">
                {project.category}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#302B27]/5 text-[#71645A] text-[10px] font-mono">
                {project.attribution}
              </span>
            </div>

            {/* Title & Tagline */}
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#302B27] group-hover:text-[#B96545] transition-colors leading-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm font-mono text-[#B96545] font-medium">
                {project.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#71645A] leading-relaxed font-normal">
              {project.description}
            </p>

            {/* Highlights List */}
            <div className="pt-2 space-y-2">
              {project.highlights.slice(0, 3).map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#302B27]/85">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Stack & Action Button */}
          <div className="pt-4 border-t border-[#302B27]/8 space-y-4">
            <div>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-[#71645A] block mb-2">
                Engineered With
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#F5F0E8] border border-[#302B27]/8 text-[#302B27] text-xs font-mono font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                href="#contact"
                withArrow
                arrowType="up-right"
                className="!text-xs font-medium"
              >
                Inquire About Similar Architecture
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
