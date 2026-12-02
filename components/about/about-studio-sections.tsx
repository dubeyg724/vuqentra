import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    num: "01",
    title: "Plain-English Clarity",
    description: "Clear decisions and honest scope without unnecessary jargon.",
  },
  {
    num: "02",
    title: "Maintainable Engineering",
    description: "Clean, well-structured architecture built for teams to own.",
  },
  {
    num: "03",
    title: "Direct Collaboration",
    description: "Work directly with the builders shaping your product and code.",
  },
  {
    num: "04",
    title: "Built for Longevity",
    description: "Thoughtful software designed to remain dependable as you grow.",
  },
];

const CADENCE_STEPS = [
  {
    num: "01",
    title: "Discovery & Scope",
    detail: "Align on business goals, workflows, and a focused first milestone.",
  },
  {
    num: "02",
    title: "Architecture & Design",
    detail: "Map screen flows, data models, and integrations clearly upfront.",
  },
  {
    num: "03",
    title: "Iterative Build",
    detail: "Ship working progress in small, testable increments.",
  },
  {
    num: "04",
    title: "Launch & Handover",
    detail: "Deploy cleanly with walkthroughs, documentation, and continuity.",
  },
];

export function AboutStudioSections() {
  return (
    <>
      {/* Studio Approach — Dual Practice Model */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6] border-b border-[rgba(26,23,21,0.08)]">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                Studio Approach
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1715] tracking-tight leading-[1.12]">
                Why we build both client software and our own products.
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C544D]">
                Client engagements keep us grounded in real operational workflows and
                business constraints. Developing our own studio products sharpens our
                long-term thinking on usability, performance, and reliability.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[rgba(26,23,21,0.12)] shadow-[0_14px_34px_-18px_rgba(26,23,21,0.12)] p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-6 sm:gap-5 items-stretch">
                  <div className="sm:col-span-5 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] text-[11px] font-medium text-[#1A1715]">
                        Verified Delivery
                      </span>
                      <h3 className="font-serif text-2xl font-normal text-[#1A1715]">
                        Client Engagements
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#5C544D] leading-relaxed">
                        Custom web software, business websites, WordPress &amp; WooCommerce
                        stores, and API integrations delivered around client needs.
                      </p>
                    </div>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline pt-2"
                    >
                      <span>Explore selected work</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div
                    className="hidden sm:flex sm:col-span-1 items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-px h-full bg-[rgba(26,23,21,0.1)] relative flex items-center justify-center">
                      <span className="px-1.5 py-1 bg-white text-[10px] font-semibold uppercase tracking-widest text-[#5C544D]">
                        &amp;
                      </span>
                    </div>
                  </div>

                  <div className="sm:hidden h-px bg-[rgba(26,23,21,0.1)]" aria-hidden="true" />

                  <div className="sm:col-span-5 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F8F4EC] border border-[#C85A32]/30 text-[11px] font-medium text-[#B34A24]">
                        In Active Development
                      </span>
                      <h3 className="font-serif text-2xl font-normal text-[#1A1715]">
                        Vuqentra Products
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#5C544D] leading-relaxed">
                        BookItStays, MyPOS, CrewTaskFlow, and Squadora—focused software products
                        built and refined inside the studio.
                      </p>
                    </div>
                    <Link
                      href="/#products"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline pt-2"
                    >
                      <span>View studio products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Studio Principles */}
      <section className="py-16 sm:py-24 bg-[#FBF8F3]">
        <Container size="wide">
          <Reveal className="max-w-2xl space-y-3 mb-10 sm:mb-12">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
              Core Principles
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1715] tracking-tight">
              How we work
            </h2>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {PRINCIPLES.map((item) => (
              <StaggerItem key={item.num}>
                <div className="h-full rounded-2xl bg-white border border-[rgba(26,23,21,0.12)] p-6 space-y-3">
                  <span className="inline-block text-xs font-sans font-semibold text-[#B34A24] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#1A1715] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C544D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Collaboration Cadence — Dark Espresso Band */}
      <section className="py-16 sm:py-24 bg-[#1A1715] text-[#FBF8F3]">
        <Container size="wide">
          <Reveal className="max-w-2xl space-y-3 mb-10 sm:mb-12">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#D5A98C]">
              Collaboration Cadence
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FBF8F3] tracking-tight">
              From first conversation to launch
            </h2>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-white/15 pt-8"
          >
            {CADENCE_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <div className="h-full rounded-xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-2.5">
                  <span className="inline-block text-xs font-sans font-semibold text-[#D5A98C] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#FBF8F3]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FBF8F3]/70 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>
    </>
  );
}
