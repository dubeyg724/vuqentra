import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { HeroVisual } from "@/components/hero/hero-visual";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24 bg-[#FBF8F3] overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column: Editorial Headline & Primary Actions */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <Reveal immediate delay={0.04} direction="up" distance={14}>
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-6 h-px bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#5C544D]">
                  Digital Product &amp; Software Studio
                </span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} direction="up" distance={22}>
              <h1 className="font-serif text-[2.65rem] sm:text-[3.4rem] xl:text-[4rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06] max-w-xl">
                We design and build{" "}
                <span className="text-[#C85A32]">digital products</span> that solve real
                business problems.
              </h1>
            </Reveal>

            <Reveal immediate delay={0.22} direction="up" distance={18}>
              <p className="mt-6 text-base sm:text-[17px] text-[#5C544D] leading-[1.65] font-normal max-w-lg">
                Custom software, SaaS platforms, business applications, WordPress sites,
                e-commerce, and integrations &mdash; built for founders and growing
                businesses.
              </p>
            </Reveal>

            <Reveal immediate delay={0.3} direction="up" distance={16}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 no-underline hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
                >
                  <span>Discuss a project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/#work"
                  className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#1A1715] hover:text-[#B34A24] border-b border-[rgba(26,23,21,0.28)] hover:border-[#B34A24] transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B34A24]"
                >
                  <span>Explore our work</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Stayora Product Showcase Mockup */}
          <div className="lg:col-span-7 w-full">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
