"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { SERVICES_FAQ } from "@/data/services-data";

export function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/40 border-t border-[#302B27]/10 relative overflow-hidden select-none">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading & Context */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: editorialEase }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
                FREQUENTLY ASKED QUESTIONS
              </span>
              <span className="w-8 h-px bg-[#B96545]" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
              Clear answers to <br />
              <span className="italic text-[#B96545]">common questions.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-md font-normal pt-1">
              Have questions about how we work, technology options, or project
              timelines? Here are direct answers to the questions clients ask us most often.
            </p>

            <div className="pt-6 border-t border-[#302B27]/10 font-mono text-xs text-[#71645A] space-y-1">
              <div>Have a unique or complex requirement?</div>
              <div className="text-[#B96545] font-semibold">
                We&apos;re happy to advise during our discovery consultation.
              </div>
            </div>
          </motion.div>

          {/* Right Column: 8 Accordion Items */}
          <div className="lg:col-span-7 divide-y divide-[#302B27]/10 border-t border-b border-[#302B27]/10">
            {SERVICES_FAQ.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#302B27] group-hover:text-[#B96545] transition-colors leading-snug">
                      {faq.question}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors mt-0.5 ${
                        isOpen
                          ? "bg-[#B96545] text-white"
                          : "bg-[#E8DCCB] text-[#302B27] group-hover:bg-[#B96545] group-hover:text-white"
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: { duration: 0.35, ease: editorialEase },
                            opacity: { duration: 0.25, delay: 0.05 },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            height: { duration: 0.25, ease: editorialEase },
                            opacity: { duration: 0.2 },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3.5 text-xs sm:text-sm text-[#71645A] leading-relaxed pr-8">
                          {faq.answer}
                        </p>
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
  );
}
