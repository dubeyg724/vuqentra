"use client";

import React, { useState } from "react";
import { CheckCircle2, Flag, Rocket, Search, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

interface ProcessStep {
  num: string;
  title: string;
  headline: string;
  description: string;
  activities: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Discover",
    headline: "Understand the business, requirements and challenges.",
    description:
      "We begin by immersing ourselves in your everyday operations, interviewing stakeholders, examining legacy constraints, and identifying the exact operational bottlenecks.",
    activities: [
      "Operational workflow mapping",
      "Stakeholder interviews & pain-point discovery",
      "Technical constraint & security audit",
      "Business outcome definition",
    ],
    icon: Search,
  },
  {
    num: "02",
    title: "Define",
    headline: "Establish the product direction, scope and technical architecture.",
    description:
      "We translate discoveries into precise specifications: choosing the optimal technology stack, mapping relational database schemas, and setting milestone boundaries.",
    activities: [
      "System architecture blueprinting",
      "Database schema & API contracts",
      "Milestone breakdown & delivery roadmap",
      "Risk assessment & mitigation plan",
    ],
    icon: Flag,
  },
  {
    num: "03",
    title: "Design & Build",
    headline: "Create intuitive experiences and engineer reliable software.",
    description:
      "Our designers and senior engineers work in tight unison, crafting high-fidelity design systems while implementing type-safe code, automated test suites, and robust backends.",
    activities: [
      "Component-driven UI/UX design systems",
      "End-to-end full-stack engineering",
      "Automated testing & type safety",
      "Continuous iterative client reviews",
    ],
    icon: Terminal,
  },
  {
    num: "04",
    title: "Launch & Evolve",
    headline: "Deploy, monitor, improve and support the product as requirements evolve.",
    description:
      "We orchestrate smooth production deployments, provision automated cloud telemetry, and remain dedicated partners as your user base and business requirements scale.",
    activities: [
      "Zero-downtime production deployment",
      "Real-time monitoring & latency tracking",
      "User feedback analysis & refinements",
      "Ongoing architectural evolution",
    ],
    icon: Rocket,
  },
];

export function AboutProcess() {
  const [selectedStep, setSelectedStep] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#E8DCCB]/40 border-t border-[#302B27]/10 relative overflow-hidden select-none">
      <Container size="wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: editorialEase }}
          className="max-w-3xl mb-14 sm:mb-20 space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold tracking-[0.25em] uppercase text-[#B96545]">
              OUR WORKING PROCESS
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            From the first conversation <br />
            <span className="italic text-[#B96545]">to the final product.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            We work as an integrated engineering partner. Our structured four-step methodology ensures predictability, technical rigor, and complete transparency from concept through production.
          </p>
        </motion.div>

        {/* Desktop View: Horizontal Editorial Timeline */}
        <div className="hidden lg:block relative">
          {/* Horizontal Connection Track Line */}
          <div
            className="absolute top-10 left-12 right-12 h-px bg-[#302B27]/15 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = selectedStep === idx;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                    ease: editorialEase,
                  }}
                  onClick={() => setSelectedStep(idx)}
                  className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-white border-[#B96545] shadow-lg -translate-y-1.5"
                      : "bg-white/70 border-[#302B27]/10 hover:bg-white hover:border-[#302B27]/25 hover:-translate-y-1"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Step Icon Node */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-[#B96545] text-white shadow-xs"
                            : "bg-[#E8DCCB] text-[#302B27]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-sm font-bold text-[#B96545]">
                        {step.num}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#302B27]">
                      {step.title}
                    </h3>

                    <p className="font-serif text-sm text-[#302B27] leading-snug italic">
                      &ldquo;{step.headline}&rdquo;
                    </p>

                    <p className="text-xs text-[#71645A] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Deliverable points */}
                  <div className="pt-6 mt-6 border-t border-[#302B27]/8 space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#71645A]">
                      Key Milestones:
                    </div>
                    <ul className="space-y-1.5">
                      {step.activities.slice(0, 3).map((act) => (
                        <li
                          key={act}
                          className="flex items-start gap-1.5 text-xs text-[#302B27]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0 mt-0.5" />
                          <span className="leading-tight">{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet View: Vertical Timeline */}
        <div className="lg:hidden space-y-6 relative">
          <div
            className="absolute left-6 top-8 bottom-8 w-px bg-[#302B27]/15 -z-0"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.6,
                  delay: shouldReduceMotion ? 0 : idx * 0.1,
                  ease: editorialEase,
                }}
                className="relative pl-14"
              >
                {/* Node on Vertical Track */}
                <div className="absolute left-2.5 top-5 -translate-x-1/2 w-8 h-8 rounded-full bg-[#B96545] text-white flex items-center justify-center font-mono text-xs font-bold shadow-xs">
                  {idx + 1}
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#302B27]/10 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#B96545]">
                      PHASE {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#71645A]" />
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#302B27]">
                    {step.title}
                  </h3>

                  <p className="font-serif text-sm text-[#302B27] italic leading-snug">
                    {step.headline}
                  </p>

                  <p className="text-xs text-[#71645A] leading-relaxed">
                    {step.description}
                  </p>

                  <div className="pt-3 border-t border-[#302B27]/8 space-y-1.5">
                    {step.activities.map((act) => (
                      <div
                        key={act}
                        className="flex items-center gap-2 text-xs text-[#302B27]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545] shrink-0" />
                        <span>{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
