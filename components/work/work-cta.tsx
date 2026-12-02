"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { VuqentraLogo } from "@/components/ui/vuqentra-logo";
import { Reveal } from "@/components/ui/reveal";

export function WorkCta() {
  return (
    <section className="py-16 sm:py-24 bg-[#FBF8F3]">
      <Container size="wide">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
            {/* Compact Linen Project Directory Card (Left) */}
            <div className="relative z-10 lg:col-span-5">
              <div className="relative bg-[#F5EFE6] border border-[rgba(26,23,21,0.16)] shadow-[0_18px_40px_-16px_rgba(26,23,21,0.14)] p-7 sm:p-9 space-y-6">
                {/* Left Hinge Crease */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-[rgba(26,23,21,0.12)]"
                  aria-hidden="true"
                />

                {/* Slender Terracotta Bookmark Ribbon */}
                <div
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20px] z-20"
                  aria-hidden="true"
                >
                  <svg width="14" height="22" viewBox="0 0 16 28" fill="none">
                    <path d="M0 0H16V28L8 21L0 28V0Z" fill="#C85A32" />
                    <path d="M0 0H16V3H0V0Z" fill="#B34A24" />
                  </svg>
                </div>

                <div className="pl-3 flex items-center justify-between">
                  <VuqentraLogo variant="light" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B34A24]">
                    Project Directory
                  </span>
                </div>

                <div className="pl-3 pt-4 border-t border-[rgba(26,23,21,0.12)]">
                  <p className="font-serif text-xl sm:text-2xl text-[#1A1715] leading-snug">
                    &ldquo;Tell us about your idea and let&rsquo;s build it{" "}
                    <span className="italic text-[#C85A32]">together.</span>&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Tablet-Framed CTA Panel (Right) */}
            <div className="relative z-20 lg:col-span-7 lg:-ml-4">
              <div className="rounded-[22px] p-[2px] bg-gradient-to-br from-[#CFC8BE] to-[#7D756C] shadow-[0_24px_54px_-16px_rgba(26,23,21,0.24)]">
                <div className="rounded-[20px] bg-[#1A1715] p-3 sm:p-4">
                  <div className="rounded-[12px] bg-white p-6 sm:p-8 lg:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="space-y-2.5 max-w-md">
                      <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B34A24] block">
                        Start Your Project
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1715] tracking-tight">
                        Have a project in mind?
                      </h2>
                      <p className="text-sm text-[#5C544D] leading-relaxed">
                        Whether it&rsquo;s a custom software solution, a SaaS product, or
                        a business website, we&rsquo;d love to hear about your idea.
                      </p>
                    </div>

                    <Link
                      href="/#contact"
                      className="group shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#C85A32] hover:bg-[#B34A24] text-white text-sm font-semibold shadow-xs transition-all duration-200 no-underline hover:-translate-y-0.5"
                    >
                      <span>Discuss a project</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
