import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { Container } from "@/components/ui/container";
import { Reveal, ScrollProgressBar } from "@/components/ui/reveal";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { ContactInquiryWrapper } from "@/components/contact/contact-inquiry-wrapper";

export const metadata: Metadata = {
  title: "Start a Project | Contact Vuqentra",
  description:
    "Share your idea, software scope, or website requirements with Vuqentra. Direct review, practical next steps, and strict confidentiality.",
  openGraph: {
    title: "Start a Project | Contact Vuqentra",
    description:
      "Tell us what you are building. Every project inquiry is reviewed personally and kept confidential.",
    type: "website",
  },
};

function RestrainedShelfPot() {
  return (
    <div
      className="hidden lg:block pointer-events-none select-none pt-4"
      aria-hidden="true"
    >
      <div className="relative inline-flex items-end">
        <div className="absolute -bottom-1 left-2 w-14 h-3 rounded-full bg-[#1A1715]/[0.07] blur-sm" />
        <svg width="64" height="78" viewBox="0 0 88 108" fill="none">
          <path
            d="M44 62C44 45 45 31 46 18"
            stroke="#5D6B58"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M45 46C36 42 30 35 28 28C36 29 42 35 45 46Z" fill="#6D7D67" />
          <path d="M45 36C54 32 60 25 62 18C54 19 48 25 45 36Z" fill="#7D8E77" />
          <path d="M46 25C39 20 35 14 35 8C41 11 45 17 46 25Z" fill="#879880" />
          <rect
            x="24"
            y="60"
            width="40"
            height="42"
            rx="4"
            fill="#EFE7DB"
            stroke="#D6C9B8"
            strokeWidth="1"
          />
          <rect x="24" y="60" width="40" height="5" rx="2" fill="#E3D7C6" />
        </svg>
      </div>
    </div>
  );
}

const NEXT_STEPS = [
  {
    num: "1.",
    text: "Reviewed directly by our team",
  },
  {
    num: "2.",
    text: "Practical scope & timeline reply",
  },
  {
    num: "3.",
    text: "Clear next step without pressure",
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <Container size="wide">
          {/* Editorial Header */}
          <Reveal immediate direction="up" distance={16}>
            <div className="max-w-2xl mx-auto lg:text-center space-y-3.5 mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 lg:justify-center">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                  Start a Project
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06]">
                Tell us what you are{" "}
                <span className="italic text-[#C85A32]">building.</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#5C544D]">
                Share a few essentials below. Every inquiry is reviewed personally and kept
                strictly confidential.
              </p>
            </div>
          </Reveal>

          {/* Two-Column Brief Layout — Form first on mobile, Right side on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Project Inquiry Brief Card */}
            <Reveal
              immediate
              delay={0.06}
              direction="up"
              distance={16}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="rounded-2xl bg-white border border-[rgba(26,23,21,0.14)] shadow-[0_20px_50px_-20px_rgba(26,23,21,0.14)] p-6 sm:p-8 lg:p-9 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[rgba(26,23,21,0.1)]">
                  <h2 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#1A1715]">
                    Project Inquiry Brief
                  </h2>
                  <span className="text-[11px] text-[#5C544D]">
                    Fields marked <span className="text-[#B34A24] font-semibold">*</span>{" "}
                    are required
                  </span>
                </div>

                <Suspense fallback={<InquiryForm rows={4} />}>
                  <ContactInquiryWrapper />
                </Suspense>
              </div>
            </Reveal>

            {/* Left Warm Sand Studio Brief Sidebar */}
            <Reveal
              immediate
              delay={0.1}
              direction="up"
              distance={16}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="rounded-2xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.12)] p-6 sm:p-8 space-y-7">
                <div className="space-y-4">
                  <h2 className="font-serif text-2xl font-normal text-[#1A1715]">
                    What happens next
                  </h2>
                  <ol className="space-y-3">
                    {NEXT_STEPS.map((item) => (
                      <li
                        key={item.num}
                        className="flex items-start gap-2.5 text-sm text-[#1A1715]"
                      >
                        <span className="font-semibold text-[#B34A24] tabular-nums">
                          {item.num}
                        </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="h-px bg-[rgba(26,23,21,0.12)]" aria-hidden="true" />

                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C544D]">
                    Direct contact
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href="https://wa.me/919179176239"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[rgba(26,23,21,0.14)] hover:border-[#C85A32] text-sm font-medium text-[#1A1715] transition-colors no-underline"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C85A32] shrink-0" />
                      <span>Message on WhatsApp</span>
                    </a>
                    <p className="text-xs text-[#5C544D] leading-relaxed">
                      Prefer sending details asynchronously? Use the Project Inquiry Brief
                      and we will reply via WhatsApp or email.
                    </p>
                  </div>
                </div>

                <RestrainedShelfPot />
              </div>
            </Reveal>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
