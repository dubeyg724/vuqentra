"use client";

import React from "react";
import { MessageSquare, Mail, MapPin, Clock, CalendarCheck, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";
import { InquiryForm } from "@/components/contact/inquiry-form";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 lg:py-32 bg-sand border-t border-ink-subtle relative overflow-hidden"
    >
      <Container size="wide">
        {/* Section Top Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="flex items-center justify-between pb-6 mb-10 border-b border-ink-subtle"
        >
          <div className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-accessible">
            <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
            <span>LET&apos;S BUILD SOMETHING TOGETHER</span>
          </div>

          <div className="font-mono text-xs text-ink-muted uppercase tracking-widest hidden sm:block">
            Project Inquiries
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: editorialEase }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Headline, Contact Links & Plain-Language Status */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-espresso-ink font-normal leading-[1.14] tracking-tight">
                Have a project in mind? <br />
                <span className="italic text-terracotta-accent">Let&apos;s talk.</span>
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-normal">
                Whether you need custom software, a SaaS product, a WordPress or WooCommerce website, or an integrated business system, share your requirements and we&apos;ll follow up with practical next steps.
              </p>

              {/* Direct Contact Channels */}
              <div className="space-y-3.5 pt-2">
                <a
                  href="https://wa.me/919179176239"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-ink-subtle hover-border-terracotta transition-all duration-200 no-underline shadow-xs hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-terracotta-accessible text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-wider uppercase text-terracotta-accessible">
                      WhatsApp Direct
                    </div>
                    <div className="font-serif text-base font-medium text-espresso-ink group-hover-terracotta transition-colors">
                      +91 91791 76239
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:inquiries@vuqentra.com"
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-ink-subtle hover-border-terracotta transition-all duration-200 no-underline shadow-xs hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-espresso-ink text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-wider uppercase text-ink-muted">
                      Email
                    </div>
                    <div className="font-serif text-base font-medium text-espresso-ink group-hover-terracotta transition-colors">
                      inquiries@vuqentra.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-paper border border-ink-subtle">
                  <div className="w-10 h-10 rounded-xl bg-white border border-ink-subtle text-espresso-ink flex items-center justify-center shrink-0">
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

          {/* Right Column: Clean White Form Card */}
          <div className="lg:col-span-7 hp-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-md">
            <div className="mb-6 pb-4 border-b border-ink-subtle">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-accessible">
                Project Inquiry Form
              </div>
              <p className="text-xs text-ink-muted mt-1 font-normal">
                Fields marked with <span className="text-terracotta-accessible font-bold">*</span> are required.
              </p>
            </div>

            <InquiryForm />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
