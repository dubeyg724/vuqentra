"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";

export function SolutionsCta() {
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-[#302B27] text-[#F5F0E8] relative overflow-hidden select-none">
      {/* Subtle Terracotta Background Auras */}
      <div
        className="pointer-events-none absolute -top-40 right-10 w-[500px] h-[500px] rounded-full bg-[#B96545]/15 blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-10 w-[450px] h-[450px] rounded-full bg-[#873F30]/20 blur-3xl -z-10"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Label */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/15">
            <span className="w-2 h-2 rounded-full bg-[#B96545]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D5A98C] font-semibold">
              START YOUR DIGITAL TRANSFORMATION
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-[#F5F0E8] tracking-tight leading-[1.12]">
            Have a business challenge?{" "}
            <span className="italic font-serif text-[#D5A98C]">Let&apos;s build the right solution.</span>
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#E8DCCB]/80 font-sans leading-relaxed max-w-2xl mx-auto font-normal">
            Whether you are looking to streamline operations, replace fragile spreadsheets, launch an online
            platform or build custom business software, our engineers are ready to help.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#B96545] text-[#FFFFFF] text-sm font-semibold transition-all duration-300 hover:bg-[#873F30] hover:shadow-xl hover:shadow-[#B96545]/20 group"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="https://wa.me/919179176239"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 text-[#F5F0E8] text-sm font-semibold transition-all duration-300 hover:bg-[#FFFFFF]/20 hover:border-[#FFFFFF]/40"
            >
              <MessageCircle className="w-4 h-4 text-[#D5A98C]" />
              <span>WhatsApp: +91 91791 76239</span>
            </a>
          </div>

          {/* Advisory reassurance pill */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#E8DCCB]/70 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B96545]" />
              Direct Engineer Consultation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D5A98C]" />
              Tailored Architecture Blueprint
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
