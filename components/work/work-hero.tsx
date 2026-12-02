"use client";

import React from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

function RestrainedStudioVisual() {
  return (
    <div className="relative w-full max-w-[460px] lg:ml-auto pt-4 select-none">
      {/* Warm Sand Architectural Arch Backdrop */}
      <div className="relative rounded-t-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.08)] pt-10 pb-8 px-6 sm:px-9">
        {/* Restrained Ceramic Accent at Outer Edge */}
        <div
          className="hidden sm:block pointer-events-none absolute -right-4 bottom-3 z-0"
          aria-hidden="true"
        >
          <svg width="64" height="82" viewBox="0 0 88 108" fill="none">
            <path
              d="M44 62C44 45 45 31 46 18"
              stroke="#5D6B58"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path d="M45 46C36 42 30 35 28 28C36 29 42 35 45 46Z" fill="#6D7D67" />
            <path d="M45 36C54 32 60 25 62 18C54 19 48 25 45 36Z" fill="#7D8E77" />
            <path d="M46 25C39 20 35 14 35 8C41 11 45 17 46 25Z" fill="#879880" />
            <rect
              x="24"
              y="60"
              width="40"
              height="42"
              rx="4"
              fill="#EFE7DB"
              stroke="#D6C9B8"
              strokeWidth="1"
            />
            <rect x="24" y="60" width="40" height="5" rx="2" fill="#E3D7C6" />
          </svg>
        </div>

        {/* Minimal Software Interface Preview Card */}
        <div className="relative z-10 rounded-2xl bg-white border border-[rgba(26,23,21,0.1)] shadow-[0_18px_42px_-16px_rgba(26,23,21,0.12)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#F8F4EC] border-b border-[rgba(26,23,21,0.08)] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1A1715]/20" />
              <span className="w-2 h-2 rounded-full bg-[#1A1715]/20" />
              <span className="w-2 h-2 rounded-full bg-[#C85A32]" />
            </div>
            <span className="text-[10px] font-medium text-[#5C544D]">
              vuqentra.studio/work
            </span>
          </div>

          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#B34A24] font-semibold">
                  Active Product Builds
                </div>
                <div className="font-serif text-lg text-[#1A1715] mt-0.5">
                  BookItStays &bull; MyPOS &bull; CrewTaskFlow &bull; Squadora
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)] p-3">
                <div className="text-[10px] text-[#5C544D]">Platforms</div>
                <div className="font-medium text-[#1A1715] mt-0.5">
                  Web, SaaS &amp; POS
                </div>
              </div>
              <div className="rounded-xl bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)] p-3">
                <div className="text-[10px] text-[#5C544D]">Status</div>
                <div className="font-medium text-[#B34A24] mt-0.5">
                  In development
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkHero() {
  return (
    <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24 bg-[#FBF8F3] border-b border-[rgba(26,23,21,0.08)] overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal immediate delay={0.04} direction="up" distance={14}>
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
                  Our Work
                </span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} direction="up" distance={22}>
              <h1 className="font-serif text-[2.65rem] sm:text-[3.5rem] lg:text-[4.15rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06] max-w-2xl">
                Projects that turn ideas into real{" "}
                <span className="italic text-[#C85A32]">solutions.</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.22} direction="up" distance={18}>
              <p className="text-base sm:text-[17px] text-[#5C544D] leading-[1.65] max-w-xl">
                A collection of products, platforms, and digital experiences we&rsquo;ve
                built for businesses across different industries.
              </p>
            </Reveal>
          </div>

          {/* Right Subtle Visual */}
          <Reveal
            immediate
            delay={0.2}
            direction="left"
            distance={20}
            className="lg:col-span-5"
          >
            <RestrainedStudioVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
