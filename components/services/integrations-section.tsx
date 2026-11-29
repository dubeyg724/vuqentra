"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  CreditCard,
  FileText,
  MessageSquare,
  Network,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { INTEGRATIONS_LIST } from "@/data/services-data";

export function IntegrationsSection() {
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
              INTEGRATIONS &amp; AUTOMATION
            </span>
            <span className="w-8 h-px bg-[#B96545]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#302B27] font-normal leading-[1.15] tracking-tight">
            Connect Your Systems. <br />
            <span className="italic text-[#B96545]">Simplify Your Operations.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#71645A] leading-relaxed max-w-2xl font-normal pt-1">
            Modern businesses run on diverse software. We build secure bridges
            between your website, payment processors, accounting ledgers, and third-party
            APIs — eliminating manual data re-entry and reducing operational friction.
          </p>
        </motion.div>

        {/* Central Visual Architecture Diagram + Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Visual Connected Systems Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: editorialEase }}
            className="lg:col-span-6 relative rounded-3xl bg-white border border-[#302B27]/12 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)] p-6 sm:p-8 space-y-6"
          >
            {/* Window header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#302B27]/10 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-[#B96545]" />
                <span className="font-bold text-[#302B27]">SYSTEM TOPOLOGY</span>
              </div>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold">
                All Connectors Active
              </span>
            </div>

            {/* Central Node Visual */}
            <div className="relative py-6 flex flex-col items-center justify-center">
              {/* Hub Node (Vuqentra Core) */}
              <div className="z-10 p-5 rounded-2xl bg-[#FAF6F0] border-2 border-[#B96545] shadow-md text-center max-w-[220px]">
                <div className="w-8 h-8 rounded-xl bg-[#B96545] text-white flex items-center justify-center mx-auto mb-2 font-serif font-bold text-xs">
                  V
                </div>
                <div className="font-serif font-bold text-sm text-[#302B27]">VUQENTRA ENGINE</div>
                <div className="font-mono text-[9px] text-[#71645A] mt-0.5">Automated Event Hub</div>
              </div>

              {/* Connected Orbiting Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full mt-6 pt-6 border-t border-[#302B27]/8 font-mono text-xs">
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#B96545]" />
                  <span>Stripe / UPI</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#873F30]" />
                  <span>QuickBooks</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#B96545]" />
                  <span>WhatsApp API</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-[#D5A98C]" />
                  <span>Automations</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#873F30]" />
                  <span>REST Webhooks</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#302B27]/8 flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-[#B96545]" />
                  <span>Sync Queues</span>
                </div>
              </div>
            </div>

            <div className="pt-2 text-center">
              <span className="font-mono text-[10px] text-[#71645A]">
                Bi-Directional Encryption &bull; End-to-End SSL &bull; Zero Data Loss Guarantees
              </span>
            </div>
          </motion.div>

          {/* Right Column: 7 Specific Integration Capabilities */}
          <div className="lg:col-span-6 space-y-3.5">
            {INTEGRATIONS_LIST.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                  ease: editorialEase,
                }}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-[#302B27]/10 hover:border-[#B96545]/40 transition-colors shadow-2xs flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-xl bg-[#FAF6F0] text-[#B96545] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                  0{idx + 1}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-base sm:text-lg font-medium text-[#302B27]">
                      {item.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-[#FAF6F0] font-mono text-[9px] text-[#71645A] uppercase">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#71645A] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            <div className="pt-4">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#B96545] hover:text-[#873F30] transition-colors"
              >
                <span>Discuss API &amp; Integration Needs</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
