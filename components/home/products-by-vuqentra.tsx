import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import {
  CrewTaskFlowMockup,
  MyPosMockup,
  SquadoraMobileMockup,
  StayoraMockup,
} from "@/components/home/product-mockups";

export function ProductsByVuqentra() {
  return (
    <section
      id="products"
      className="scroll-mt-24 below-fold-section bg-[#FBF8F3] py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide">
        {/* Split Asymmetric Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-14 sm:mb-16">
            <div className="lg:col-span-5 pt-1">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5C544D]">
                  Our Products
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-[1.08]">
                Ideas we believe{" "}
                <span className="italic text-[#C85A32]">should exist.</span>
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#5C544D] max-w-2xl">
                Alongside client work, we build our own products to solve real-world business
                needs. Here are the products currently in development at Vuqentra.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3-Row Editorial Bento Stack */}
        <div className="space-y-7 lg:space-y-8">
          {/* 01 — BookItStays */}
          <Reveal>
            <article className="group bg-[#E6DDD0] overflow-hidden lg:min-h-[630px] transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(26,23,21,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[630px]">
              {/* Left Copy Panel */}
              <div className="lg:col-span-4 p-8 sm:p-11 lg:p-14 flex flex-col justify-between gap-12">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#5C544D]">
                    01 / Hospitality
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#1A1715]/20 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5C544D]">
                    In development
                  </span>
                </div>

                <div className="space-y-5">
                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-[3.1rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-none">
                    BookItStays
                  </h3>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#5C544D] max-w-sm">
                    A calmer way for independent hospitality teams to manage stays,
                    reservations, guests, and the everyday details in between.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/work/bookitstays"
                      className="inline-flex items-center gap-4 pb-2 border-b border-[#1A1715]/75 text-[13px] font-medium text-[#1A1715] hover:text-[#B34A24] hover:border-[#B34A24] transition-colors no-underline"
                    >
                      <span>Product overview</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Flush-Edge Dashboard Mockup */}
              <div className="lg:col-span-8 pt-6 sm:pt-12 lg:pt-16 pl-5 sm:pl-10 lg:pl-6 pr-0 pb-0 flex items-end">
                <StayoraMockup />
              </div>
            </div>
            </article>
          </Reveal>

          {/* 02 & 03 — CrewTaskFlow & MyPOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {/* 02 — CrewTaskFlow */}
            <Reveal delay={0.06}>
              <article className="group bg-[#DCE2DB] p-8 sm:p-11 lg:p-12 min-h-[520px] md:min-h-[600px] flex flex-col justify-between gap-10 overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(26,23,21,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#5C544D]">
                  02 / Team Operations
                </span>
                <span className="inline-flex items-center rounded-full border border-[#1A1715]/20 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5C544D]">
                  In development
                </span>
              </div>

              <div className="py-3 sm:px-2">
                <CrewTaskFlowMockup />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-[2.45rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-tight">
                  CrewTaskFlow
                </h3>
                <p className="text-[15px] leading-relaxed text-[#5C544D] max-w-md">
                  A practical workspace for assigning work, coordinating teams, and
                  keeping progress visible.
                </p>
                <div className="pt-2">
                  <Link
                    href="/work/crewtaskflow"
                    className="inline-flex items-center gap-4 pb-2 border-b border-[#1A1715]/75 text-[13px] font-medium text-[#1A1715] hover:text-[#B34A24] hover:border-[#B34A24] transition-colors no-underline"
                  >
                    <span>Product overview</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              </article>
            </Reveal>

            {/* 03 — MyPOS */}
            <Reveal delay={0.14}>
              <article className="group bg-[#EFE1D5] p-8 sm:p-11 lg:p-12 min-h-[520px] md:min-h-[600px] flex flex-col justify-between gap-10 overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_60px_-20px_rgba(26,23,21,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#5C544D]">
                  03 / Retail
                </span>
                <span className="inline-flex items-center rounded-full border border-[#1A1715]/20 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5C544D]">
                  In development
                </span>
              </div>

              <div className="py-3 sm:px-2">
                <MyPosMockup />
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-[2.45rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-tight">
                  MyPOS
                </h3>
                <p className="text-[15px] leading-relaxed text-[#5C544D] max-w-md">
                  A fast, focused point-of-sale experience for the everyday realities of
                  running a business.
                </p>
                <div className="pt-2">
                  <Link
                    href="/work/mypos"
                    className="inline-flex items-center gap-4 pb-2 border-b border-[#1A1715]/75 text-[13px] font-medium text-[#1A1715] hover:text-[#B34A24] hover:border-[#B34A24] transition-colors no-underline"
                  >
                    <span>Product overview</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
              </article>
            </Reveal>
          </div>

          {/* 04 — Squadora */}
          <Reveal>
            <article className="group relative bg-[#23201D] text-[#FBF8F3] overflow-hidden p-8 sm:p-12 lg:p-16 lg:min-h-[630px] flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Tilted Phone */}
              <div className="lg:col-span-5 flex justify-center">
                <SquadoraMobileMockup />
              </div>

              {/* Right Content Column */}
              <div className="relative lg:col-span-7 flex flex-col justify-between gap-16 lg:min-h-[480px]">
                {/* Top Metadata Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#FBF8F3]/60">
                    04 / Coordination
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/25 px-4 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FBF8F3]/75">
                    In development
                  </span>
                </div>

                {/* Giant Faint Watermark S */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -left-24 top-1/2 -translate-y-1/2 font-serif text-[23rem] leading-none text-white/[0.035] select-none"
                >
                  S
                </span>

                {/* Main Copy */}
                <div className="relative z-10 space-y-5 max-w-lg">
                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-[3.1rem] font-normal tracking-[-0.02em] text-[#FBF8F3] leading-none">
                    Squadora
                  </h3>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#FBF8F3]/70">
                    A focused mobile platform for bringing squads, schedules, and shared
                    activity into one clear view.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/work/squadora"
                      className="inline-flex items-center gap-4 pb-2 border-b border-white/60 text-[13px] font-medium text-[#FBF8F3] hover:text-[#D5A98C] hover:border-[#D5A98C] transition-colors no-underline"
                    >
                      <span>Product overview</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
