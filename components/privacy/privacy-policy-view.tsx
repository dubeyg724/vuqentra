"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

interface PrivacySection {
  id: string;
  num: string;
  title: string;
  paragraphs: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "information-collected",
    num: "01",
    title: "Information We Collect",
    paragraphs: [
      "When you submit a project inquiry through the Vuqentra website or contact us directly via WhatsApp, we collect only the details you choose to share: your full name, phone or WhatsApp number, optional email address, selected service category, optional budget range, and project description.",
      "When you browse public pages on the Vuqentra website, our server also records basic visit logs—including the page path, your IP address, approximate region/city headers provided by our hosting network, referring URL, and browser/device type—to understand website traffic and protect against automated abuse. We do not use third-party advertising trackers or sell personal profiles.",
    ],
  },
  {
    id: "how-inquiries-are-used",
    num: "02",
    title: "How Inquiries & Logs Are Used",
    paragraphs: [
      "We use the project details you submit solely to evaluate whether Vuqentra is a good fit for your project, contact you back via WhatsApp, phone, or email, and prepare requested project scopes or proposals.",
      "Website visit logs and IP telemetry are used internally to measure traffic across pages, diagnose technical issues, and rate-limit automated abuse. We do not sell, rent, or trade your contact information or browsing logs.",
    ],
  },
  {
    id: "data-retention",
    num: "03",
    title: "Data Retention",
    paragraphs: [
      "Project inquiry records are retained only for as long as reasonably needed for active project correspondence, proposal follow-up, and basic studio record-keeping, or until you request deletion.",
      "Website traffic and IP visit logs are periodically pruned through our admin maintenance controls (with entries older than 90 days routinely cleared during maintenance).",
    ],
  },
  {
    id: "security-measures",
    num: "04",
    title: "Security Measures",
    paragraphs: [
      "Submissions are transmitted over encrypted HTTPS connections and processed using input validation, spam filtering, and access-restricted storage.",
      "While we apply practical technical safeguards to protect inquiry records, no method of electronic transmission or storage over the internet can be guaranteed completely immune to risk.",
    ],
  },
  {
    id: "contact-details",
    num: "05",
    title: "Contact Details",
    paragraphs: [
      "If you have questions about how your inquiry details are handled, you can reach the Vuqentra studio team through our Contact / Start a Project page or directly via WhatsApp.",
    ],
  },
  {
    id: "your-rights",
    num: "06",
    title: "Your Rights & Requests",
    paragraphs: [
      "You may contact us at any time to request a copy of the inquiry information you submitted, ask us to update inaccurate contact details, or ask us to delete your inquiry record from our inbox.",
      "Simply reach out through our Contact page or WhatsApp with your inquiry reference ID (if available) or the phone number used in your submission.",
    ],
  },
];

export function PrivacyPolicyView() {
  const [activeId, setActiveId] = useState<string>(PRIVACY_SECTIONS[0].id);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container size="wide">
        {/* Editorial Header */}
        <Reveal immediate direction="up" distance={16}>
          <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                Studio Legal &amp; Trust
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-[#1A1715]">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#5C544D]">
              Last updated: December 2, 2026 &bull; Applies to the Vuqentra website &amp;
              project inquiries
            </p>
          </div>
        </Reveal>

        {/* Plain-English Summary Strip */}
        <Reveal immediate delay={0.05} direction="up" distance={14}>
          <div className="rounded-2xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.12)] px-6 py-5 sm:px-8 sm:py-6 mb-8 sm:mb-10">
            <h2 className="font-serif text-lg sm:text-xl font-normal text-[#1A1715]">
              Plain-English Summary
            </h2>
            <p className="text-sm text-[#5C544D] leading-relaxed mt-1">
              We collect the inquiry details you share so we can reply to you, plus basic
              server-side page visit and IP logs to measure traffic and protect the site. We
              never sell or rent your personal information.
            </p>
          </div>
        </Reveal>

        {/* Mobile Section Jump Control */}
        <div className="lg:hidden mb-6 sticky top-[82px] z-30">
          <div className="rounded-xl bg-[#F8F4EC]/95 backdrop-blur-sm border border-[rgba(26,23,21,0.12)] px-3.5 py-2.5 flex items-center gap-3">
            <label
              htmlFor="privacy-mobile-jump"
              className="text-xs font-semibold text-[#5C544D] shrink-0"
            >
              Sections:
            </label>
            <select
              id="privacy-mobile-jump"
              value={activeId}
              onChange={(e) => handleJump(e.target.value)}
              className="w-full bg-white border border-[rgba(26,23,21,0.14)] rounded-lg px-3 py-1.5 text-xs font-medium text-[#1A1715] focus:outline-none focus:border-[#C85A32]"
            >
              {PRIVACY_SECTIONS.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.num}. {section.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop 2-Column Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
            <nav
              aria-label="Privacy policy sections"
              className="rounded-2xl bg-[#F8F4EC] border border-[rgba(26,23,21,0.12)] p-4"
            >
              <ul className="space-y-1">
                {PRIVACY_SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveId(section.id)}
                        className={`block px-3 py-2 rounded-lg text-xs sm:text-[13px] transition-colors no-underline border-l-2 ${
                          isActive
                            ? "border-[#C85A32] bg-white text-[#B34A24] font-semibold"
                            : "border-transparent text-[#5C544D] hover:text-[#1A1715] hover:bg-white/60"
                        }`}
                      >
                        <span className="tabular-nums mr-1.5">{section.num}.</span>
                        {section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Right Single-Column Prose Sheet (68ch max measure) */}
          <div className="lg:col-span-9">
            <article className="rounded-2xl bg-white border border-[rgba(26,23,21,0.12)] shadow-[0_14px_34px_-18px_rgba(26,23,21,0.1)] p-6 sm:p-10 lg:p-12">
              <div className="max-w-[68ch] space-y-10">
                {PRIVACY_SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 space-y-3.5 pb-8 border-b border-[rgba(26,23,21,0.08)] last:border-b-0 last:pb-0"
                  >
                    <div className="text-xs font-sans font-semibold text-[#B34A24] tabular-nums">
                      {section.num}
                    </div>
                    <h2 className="font-serif text-2xl sm:text-[1.65rem] font-normal text-[#1A1715]">
                      {section.title}
                    </h2>

                    <div className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#5C544D]">
                      {section.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </section>
                ))}

                {/* Contact Box */}
                <div className="rounded-xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.12)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-[#1A1715]">
                      Questions or data deletion requests?
                    </div>
                    <p className="text-xs text-[#5C544D]">
                      Submit a request via our{" "}
                      <Link
                        href="/contact"
                        className="font-semibold text-[#B34A24] underline underline-offset-2"
                      >
                        Contact page
                      </Link>{" "}
                      or message us on WhatsApp.
                    </p>
                  </div>
                  <a
                    href="https://wa.me/919179176239"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[rgba(26,23,21,0.14)] hover:border-[#C85A32] text-xs font-semibold text-[#1A1715] transition-colors no-underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#C85A32]" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </div>
  );
}
