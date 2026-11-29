"use client";

import React, { useState } from "react";
import {
  Code2,
  Database,
  Globe,
  Network,
  Server,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

interface TechGroup {
  id: string;
  name: string;
  role: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  technologies: {
    name: string;
    description: string;
  }[];
}

const TECH_ECOSYSTEM: TechGroup[] = [
  {
    id: "backend",
    name: "Backend Engineering",
    role: "Core Application Logic & APIs",
    icon: Server,
    description:
      "Resilient, type-safe application services engineered for transactional integrity, scalable throughput, and high-concurrency background workflows.",
    technologies: [
      {
        name: "Node.js",
        description: "Event-driven asynchronous microservices & real-time streaming",
      },
      {
        name: "Laravel",
        description: "Robust PHP MVC architecture for scalable business platforms",
      },
      {
        name: "PHP",
        description: "Modern, strictly-typed operational systems and core backends",
      },
    ],
  },
  {
    id: "frontend",
    name: "Frontend Architecture",
    role: "Reactive User Interfaces",
    icon: Globe,
    description:
      "Ultra-responsive, accessible user interfaces built with modern component architectures for seamless, desktop-quality web applications.",
    technologies: [
      {
        name: "Next.js",
        description: "React framework with Server Components & edge optimization",
      },
      {
        name: "React",
        description: "Declarative component-driven interfaces & interactive state",
      },
    ],
  },
  {
    id: "database",
    name: "Database Systems",
    role: "Data Persistence & Schemas",
    icon: Database,
    description:
      "Strictly normalized relational databases with granular indexing, tenant isolation, and transactional ACID guarantees.",
    technologies: [
      {
        name: "PostgreSQL",
        description: "Advanced relational database with JSONB and Row Level Security",
      },
      {
        name: "MySQL",
        description: "High-performance operational datastore for web workloads",
      },
    ],
  },
  {
    id: "infrastructure",
    name: "Cloud & Infrastructure",
    role: "Hosting, Containers & Delivery",
    icon: Code2,
    description:
      "Reliable cloud deployment architecture, automated container pipelines, reverse proxying, and zero-downtime release cycles.",
    technologies: [
      {
        name: "AWS",
        description: "Scalable cloud compute, managed databases, and cloud storage",
      },
      {
        name: "Docker",
        description: "Isolated containerization for consistent deployment environments",
      },
      {
        name: "Nginx",
        description: "High-throughput reverse proxy, SSL termination & edge caching",
      },
    ],
  },
  {
    id: "integrations",
    name: "Ecosystem Integrations",
    role: "Interconnected Systems",
    icon: Network,
    description:
      "Connecting digital platforms securely to external commercial services, payment networks, financial ledgers, and operational middleware.",
    technologies: [
      {
        name: "REST APIs",
        description: "Well-documented, predictable endpoints and webhook listeners",
      },
      {
        name: "Payment Gateways",
        description: "Secure payment processing and recurring subscription billing",
      },
      {
        name: "Accounting Integrations",
        description: "Automated general ledger and transactional synchronization",
      },
      {
        name: "Third-Party Services",
        description: "Bi-directional connectors for messaging, logistics, and CRMs",
      },
    ],
  },
];

export function AboutTechnology() {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  const activeGroup = TECH_ECOSYSTEM[activeGroupIndex];

  return (
    <section className="py-24 sm:py-32 lg:py-36 bg-[#F5F0E8] border-t border-[#302B27]/10 relative overflow-hidden select-none">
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
              OUR ENGINEERING APPROACH
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            Thoughtful technology. <br />
            <span className="italic text-[#B96545]">Purposeful engineering.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            We choose technology based on the problem, the product and the future requirements of the business.
          </p>
        </motion.div>

        {/* Ecosystem Grid: 5-Category Tabs on Left/Top + Detailed Showcase on Right/Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Category Selector Stack */}
          <div className="lg:col-span-5 space-y-3">
            {TECH_ECOSYSTEM.map((group, idx) => {
              const Icon = group.icon;
              const isActive = activeGroupIndex === idx;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupIndex(idx)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                    isActive
                      ? "bg-white border-[#B96545] shadow-md -translate-y-0.5"
                      : "bg-white/60 hover:bg-white border-[#302B27]/8 hover:border-[#302B27]/20 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-[#B96545] text-white"
                          : "bg-[#E8DCCB] text-[#302B27]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-serif text-lg font-medium text-[#302B27]">
                        {group.name}
                      </div>
                      <div className="font-mono text-xs text-[#71645A] mt-0.5">
                        {group.role}
                      </div>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[#D5A98C] font-semibold">
                    0{idx + 1}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Ecosystem View for Active Category */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
                transition={{ duration: 0.35, ease: editorialEase }}
                className="p-8 sm:p-10 rounded-3xl bg-white border border-[#302B27]/12 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)] space-y-8"
              >
                {/* Header within Card */}
                <div className="border-b border-[#302B27]/10 pb-6 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[#B96545] uppercase tracking-wider">
                      DOMAIN 0{activeGroupIndex + 1}
                    </span>
                    <span className="text-[#302B27]/20">•</span>
                    <span className="font-mono text-xs text-[#71645A] uppercase tracking-wider">
                      {activeGroup.role}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#302B27] font-medium leading-snug">
                    {activeGroup.name}
                  </h3>

                  <p className="text-sm sm:text-base text-[#71645A] leading-relaxed pt-1">
                    {activeGroup.description}
                  </p>
                </div>

                {/* Technology Capabilities List */}
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#302B27]">
                    Selected Core Technologies:
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {activeGroup.technologies.map((tech) => (
                      <div
                        key={tech.name}
                        className="p-4 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 hover:border-[#B96545]/40 transition-colors space-y-1.5"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0" />
                          <span className="font-mono text-sm font-bold text-[#302B27]">
                            {tech.name}
                          </span>
                        </div>
                        <p className="text-xs text-[#71645A] leading-relaxed pl-6">
                          {tech.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural Philosophy Callout */}
                <div className="pt-6 border-t border-[#302B27]/8 flex items-center justify-between text-xs font-mono text-[#71645A]">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#B96545]" />
                    <span>Purpose-driven architecture &bull; Zero vendor lock-in</span>
                  </div>
                  <span className="hidden sm:inline">Engineered for Reliability</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
