"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Database,
  Globe,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { CONNECTED_SYSTEM_PAIRS } from "@/data/solutions-data";

export function EcosystemSection() {
  const [selectedPairIndex, setSelectedPairIndex] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const selectedPair = CONNECTED_SYSTEM_PAIRS[selectedPairIndex];

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/8">
      <Container size="wide">
        <div className="space-y-12 md:space-y-16">
          {/* Section Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B96545] font-semibold">
                UNIFIED ARCHITECTURE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.12]">
              Software That Connects Your{" "}
              <span className="italic font-serif text-[#B96545]">Entire Business Operation.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#71645A] font-sans leading-relaxed">
              Disconnected software forces staff to manually enter data between tools, leading to errors and
              delays. We engineer connected business ecosystems where data moves reliably between every touchpoint.
            </p>
          </div>

          {/* Interactive Connected Architecture Stage */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)] space-y-8">
            {/* Visual Node Flow Stage */}
            <div className="relative rounded-2xl bg-[#FAF7F2] border border-[#302B27]/8 p-6 sm:p-8 md:p-12 overflow-hidden">
              {/* Subtle background connection pattern */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#B96545 0.75px, transparent 0.75px)",
                  backgroundSize: "24px 24px",
                }}
                aria-hidden="true"
              />

              {/* Node Transfer Visualization */}
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 max-w-4xl mx-auto">
                {/* Source Node */}
                <div className="w-full md:w-56 p-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#302B27]/15 shadow-sm text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#E8DCCB] text-[#302B27] mx-auto flex items-center justify-center">
                    <Globe className="w-5 h-5 text-[#873F30]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#71645A] block">
                      SOURCE SYSTEM
                    </span>
                    <span className="text-base font-serif font-bold text-[#302B27] block">
                      {selectedPair.source}
                    </span>
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-[#FAF7F2] text-[#873F30] border border-[#302B27]/6">
                    Event Triggered
                  </span>
                </div>

                {/* Animated Data Pipe / Transfer Bridge */}
                <div className="flex-1 flex flex-col items-center justify-center px-4 w-full">
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs font-semibold text-[#B96545]">
                    <Zap className="w-3.5 h-3.5" />
                    <span>{selectedPair.arrowLabel}</span>
                  </div>

                  {/* Flow Bar */}
                  <div className="relative w-full h-3 rounded-full bg-[#E8DCCB]/60 overflow-hidden flex items-center">
                    <motion.div
                      animate={{
                        x: shouldReduceMotion ? 0 : ["-100%", "200%"],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.2,
                        ease: "linear",
                      }}
                      className="w-1/3 h-full rounded-full bg-gradient-to-r from-[#D5A98C] via-[#B96545] to-[#873F30]"
                    />
                  </div>

                  <span className="font-mono text-[10px] text-[#71645A] mt-2">
                    Secure Webhook &amp; REST Bus (Zero Loss)
                  </span>
                </div>

                {/* Destination Node */}
                <div className="w-full md:w-56 p-5 rounded-2xl bg-[#FFFFFF] border-2 border-[#B96545]/40 shadow-sm text-center space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#B96545]/15 text-[#873F30] mx-auto flex items-center justify-center">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#71645A] block">
                      DESTINATION
                    </span>
                    <span className="text-base font-serif font-bold text-[#302B27] block">
                      {selectedPair.destination}
                    </span>
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-[#B96545]/10 text-[#873F30]">
                    Instant Synchronized
                  </span>
                </div>
              </div>

              {/* Explanatory callout for active pair */}
              <div className="mt-8 text-center max-w-xl mx-auto">
                <p className="text-sm font-sans text-[#302B27] font-medium bg-[#FFFFFF] border border-[#302B27]/8 rounded-xl p-3 shadow-xs">
                  {selectedPair.detail}
                </p>
              </div>
            </div>

            {/* 5 Connected Pair Cards Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {CONNECTED_SYSTEM_PAIRS.map((pair, idx) => {
                const isSelected = idx === selectedPairIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedPairIndex(idx)}
                    className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-[#302B27] text-[#F5F0E8] shadow-md shadow-[#302B27]/10"
                        : "bg-[#FAF7F2] text-[#302B27] border border-[#302B27]/8 hover:border-[#302B27]/25"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider block ${
                          isSelected ? "text-[#D5A98C]" : "text-[#B96545]"
                        }`}
                      >
                        Pipeline 0{idx + 1}
                      </span>
                      <div className="flex items-center gap-1.5 mt-1 font-serif text-sm font-semibold">
                        <span>{pair.source}</span>
                        <ArrowRight className="w-3 h-3 shrink-0" />
                        <span>{pair.destination}</span>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] mt-2 block font-mono ${
                        isSelected ? "text-[#E8DCCB]" : "text-[#71645A]"
                      }`}
                    >
                      {pair.arrowLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
