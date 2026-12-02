"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { EDITORIAL_EASE, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SERVICE_FAQS, SERVICE_PROCESS_STEPS } from "./services-data";

export function ServicesProcessAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* 4-Step Collaboration Process */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6] border-t border-[rgba(26,23,21,0.08)]">
        <Container size="wide">
          <Reveal>
            <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
              <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                Project Process
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1715] tracking-tight">
                How we work together
              </h2>
              <p className="text-sm sm:text-base text-[#5C544D] leading-relaxed">
                Every engagement follows a clear, predictable cadence from initial brief
                to production handover.
              </p>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {SERVICE_PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <div className="h-full rounded-2xl bg-white border border-[rgba(26,23,21,0.12)] p-6 space-y-3">
                  <span className="inline-block text-xs font-sans font-semibold text-[#B34A24] tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-xl font-normal text-[#1A1715] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#5C544D] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Common Questions */}
      <section className="py-16 sm:py-24 bg-[#FBF8F3] border-t border-[rgba(26,23,21,0.08)]">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-4 space-y-3">
              <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                Questions
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1715] tracking-tight leading-tight">
                Practical answers before you reach out.
              </h2>
              <p className="text-sm text-[#5C544D] leading-relaxed">
                Straightforward clarity on scope, ownership, and existing systems.
              </p>
            </Reveal>

            <div className="lg:col-span-8 space-y-3">
              {SERVICE_FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `service-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-white border border-[rgba(26,23,21,0.12)] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F8F4EC]/60 transition-colors"
                    >
                      <span className="font-serif text-lg sm:text-xl font-normal text-[#1A1715]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#B34A24] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 1, height: "auto" }
                          }
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.22,
                            ease: EDITORIAL_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-0 text-sm leading-relaxed text-[#5C544D] border-t border-[rgba(26,23,21,0.06)]">
                            <p className="pt-3.5">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
