import React from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

function StudioBlueprintCard() {
  return (
    <div className="rounded-2xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.12)] p-6 sm:p-7 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
          Product Studio Blueprint
        </span>
        <span className="text-[11px] font-sans text-[#5C544D] tabular-nums">
          Practice Map
        </span>
      </div>

      {/* Minimal Architectural Grid Visual — No stock imagery */}
      <div className="relative rounded-xl bg-[#FBF8F3] border border-[rgba(26,23,21,0.1)] p-5 sm:p-6">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          viewBox="0 0 360 180"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="180" y1="12" x2="180" y2="168" stroke="#1A1715" strokeOpacity="0.14" />
          <line x1="16" y1="90" x2="344" y2="90" stroke="#1A1715" strokeOpacity="0.14" />
          <rect
            x="120"
            y="54"
            width="120"
            height="72"
            rx="6"
            stroke="#C85A32"
            strokeOpacity="0.35"
          />
          <line x1="120" y1="54" x2="240" y2="126" stroke="#C85A32" strokeOpacity="0.25" />
          <line x1="240" y1="54" x2="120" y2="126" stroke="#C85A32" strokeOpacity="0.25" />
        </svg>

        <div className="relative z-10 grid grid-cols-2 gap-y-14 gap-x-6 py-2">
          <div className="space-y-1">
            <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
              01
            </div>
            <div className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1A1715]">
              Custom Software
            </div>
          </div>

          <div className="space-y-1 text-right">
            <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
              02
            </div>
            <div className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1A1715]">
              Web Apps
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
              03
            </div>
            <div className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1A1715]">
              E-Commerce
            </div>
          </div>

          <div className="space-y-1 text-right">
            <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
              04
            </div>
            <div className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1A1715]">
              Studio Products
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#5C544D] leading-relaxed">
        Product design and full-stack software delivery under one independent studio roof.
      </p>
    </div>
  );
}

export function AboutEditorialHero() {
  return (
    <section className="relative bg-[#FBF8F3] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[rgba(26,23,21,0.08)]">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal immediate direction="up" distance={16} className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                About Vuqentra
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06] max-w-2xl">
              An independent software studio focused on{" "}
              <span className="italic text-[#C85A32]">clarity and craft.</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C544D] max-w-xl">
              Vuqentra builds custom software, web applications, e-commerce platforms, and
              original studio products designed for everyday reliability.
            </p>
          </Reveal>

          <Reveal immediate delay={0.08} direction="up" distance={16} className="lg:col-span-5">
            <StudioBlueprintCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
