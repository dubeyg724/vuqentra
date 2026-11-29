"use client";

import React from "react";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { InquiryForm } from "@/components/contact/inquiry-form";

const NEXT_STEPS = [
  {
    step: "01",
    label: "Share your requirements in the brief or on WhatsApp",
  },
  {
    step: "02",
    label: "Our engineers review feasibility, scope, and timeline",
  },
  {
    step: "03",
    label: "We follow up directly with practical next steps",
  },
];

export function ContactSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 sm:py-28 lg:py-32 bg-sand border-t border-ink-subtle relative overflow-hidden"
    >
      <Container size="wide">
        {/* Section Top Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="flex items-center justify-between pb-6 mb-10 border-b border-ink-subtle"
        >
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accessible">
            <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
            <span>Let&apos;s build something together</span>
          </div>

          <div className="font-mono text-xs text-ink-muted uppercase tracking-widest hidden sm:block">
            Project Inquiries
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Headline, Contact Channel & Next Steps */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-ink font-normal leading-[1.12] tracking-tight">
                Have a project in mind? <br />
                <span className="italic text-terracotta-accent">Let&apos;s talk.</span>
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-normal">
                Whether you need custom software, a SaaS product, a WordPress or WooCommerce
                website, or an integrated business system, share your requirements and we&apos;ll
                follow up with practical next steps.
              </p>

              {/* Direct Contact Channels */}
              <div className="space-y-3.5 pt-1">
                <a
                  href="https://wa.me/919179176239"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 p-4 rounded-2xl bg-white border border-ink-subtle hover-border-terracotta transition-all duration-200 no-underline shadow-xs hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-terracotta-accessible text-white flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-semibold tracking-wider uppercase text-terracotta-accessible">
                        WhatsApp Direct
                      </div>
                      <div className="font-serif text-lg font-medium text-espresso-ink group-hover-terracotta transition-colors">
                        +91 91791 76239
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover-terracotta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-paper border border-ink-subtle">
                  <div className="w-11 h-11 rounded-xl bg-white border border-ink-subtle text-espresso-ink flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-wider uppercase text-ink-muted">
                      Studio Model
                    </div>
                    <div className="font-serif text-sm font-medium text-espresso-ink">
                      Remote-First Digital Studio &bull; Global Collaboration
                    </div>
                  </div>
                </div>
              </div>

              {/* What happens next card */}
              <div className="rounded-2xl bg-white border border-ink-subtle p-4 sm:p-5 space-y-3">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso-ink">
                  What happens after you reach out
                </div>
                <div className="space-y-2.5">
                  {NEXT_STEPS.map((item) => (
                    <div key={item.step} className="flex items-start gap-2.5 text-xs text-ink-muted">
                      <span className="font-mono text-[10px] font-semibold text-terracotta-accessible mt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <span className="leading-relaxed">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Plain-Language Status Summary */}
            <div className="pt-6 border-t border-ink-subtle space-y-2.5 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-ink-subtle font-mono">
                <span className="text-ink-muted flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Inquiry Review</span>
                </span>
                <span className="font-semibold text-espresso-ink">Reviewed directly by our team</span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-ink-subtle font-mono">
                <span className="text-ink-muted flex items-center gap-1.5">
                  <CalendarCheck className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Availability</span>
                </span>
                <span className="font-semibold text-terracotta-accessible">Accepting New Projects</span>
              </div>

              <div className="flex items-center justify-between py-1 border-b border-ink-subtle font-mono">
                <span className="text-ink-muted flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-terracotta-accessible" />
                  <span>Privacy</span>
                </span>
                <span className="font-semibold text-espresso-ink">Details kept confidential</span>
              </div>
            </div>
          </div>

          {/* Right Column: Polished White Form Card with Paper Header Strip */}
          <div className="lg:col-span-7 hp-card rounded-2xl sm:rounded-3xl overflow-hidden shadow-md">
            <div className="px-6 py-4 sm:px-8 bg-paper border-b border-ink-subtle flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-accessible">
                  Project Inquiry Form
                </div>
                <p className="text-xs text-ink-muted mt-0.5 font-normal">
                  Fields marked with <span className="text-terracotta-accessible font-bold">*</span> are required.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white border border-ink-subtle font-mono text-[10px] text-ink-muted hidden sm:inline-block">
                Direct to team
              </span>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 bg-white">
              <InquiryForm />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
