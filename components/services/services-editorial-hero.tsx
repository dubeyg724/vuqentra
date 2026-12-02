"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SERVICE_OFFERINGS } from "./services-data";

export function ServicesEditorialHero() {
  const [selectedId, setSelectedId] = useState<string>(SERVICE_OFFERINGS[0].id);

  const activeService =
    SERVICE_OFFERINGS.find((item) => item.id === selectedId) ?? SERVICE_OFFERINGS[0];

  return (
    <section className="relative bg-[#FBF8F3] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-[rgba(26,23,21,0.08)]">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column — Editorial Headline */}
          <Reveal immediate direction="up" distance={16} className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                Services
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06] max-w-2xl">
              Practical software built around how{" "}
              <span className="italic text-[#C85A32]">your business</span> works.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5C544D] max-w-xl">
              Clear scope, calm execution, and systems your team actually enjoys
              using—from custom business applications to fast storefronts.
            </p>
          </Reveal>

          {/* Right Column — Interactive Service Selector Card */}
          <Reveal immediate delay={0.08} direction="up" distance={16} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.12)] p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <h2 className="font-serif text-xl sm:text-[1.35rem] font-normal text-[#1A1715]">
                  Not sure where to start?
                </h2>
                <p className="text-xs sm:text-[13px] text-[#5C544D]">
                  Pick what matches your need to preview scope and jump straight there.
                </p>
              </div>

              {/* Selectable Service Pills (scrollable on narrow mobile, wrapped on desktop) */}
              <div
                className="flex sm:flex-wrap gap-2 overflow-x-auto pb-1 sm:pb-0"
                role="tablist"
                aria-label="Identify your service"
              >
                {SERVICE_OFFERINGS.map((service) => {
                  const isActive = service.id === selectedId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(service.id)}
                      className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer border ${
                        isActive
                          ? "bg-[#1A1715] text-[#FBF8F3] border-[#1A1715]"
                          : "bg-white text-[#1A1715] border-[rgba(26,23,21,0.14)] hover:border-[#C85A32] hover:text-[#B34A24]"
                      }`}
                    >
                      {service.chipLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Service Recommendation */}
              <div className="rounded-xl bg-white border border-[rgba(26,23,21,0.1)] p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B34A24]">
                    {activeService.num} &middot; {activeService.title}
                  </span>
                </div>

                <p className="text-sm text-[#1A1715] leading-relaxed">
                  {activeService.selectorGuidance}
                </p>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(26,23,21,0.08)]">
                  <a
                    href={`#service-${activeService.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C544D] hover:text-[#1A1715] transition-colors no-underline"
                  >
                    <span>Jump to details</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </a>

                  <Link
                    href={`/contact?service=${encodeURIComponent(activeService.serviceOption)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline"
                  >
                    <span>Start a brief for this</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
