import React from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { VuqentraLogo } from "@/components/ui/vuqentra-logo";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Reveal } from "@/components/ui/reveal";

function RestrainedCeramicPotAccent() {
  return (
    <div
      className="hidden lg:block pointer-events-none absolute -top-10 -left-10 z-0 select-none"
      aria-hidden="true"
    >
      {/* Soft Morning Shadow */}
      <div className="relative w-24 h-28 flex flex-col items-center justify-end">
        <div className="absolute bottom-1 right-0 w-16 h-6 rounded-full bg-[#1A1715]/[0.07] blur-md rotate-12" />
        <svg
          width="88"
          height="108"
          viewBox="0 0 88 108"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Minimal 4-leaf architectural sprig */}
          <path
            d="M44 62C44 45 45 31 46 18"
            stroke="#5D6B58"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M45 46C36 42 30 35 28 28C36 29 42 35 45 46Z"
            fill="#6D7D67"
          />
          <path
            d="M45 36C54 32 60 25 62 18C54 19 48 25 45 36Z"
            fill="#7D8E77"
          />
          <path
            d="M46 25C39 20 35 14 35 8C41 11 45 17 46 25Z"
            fill="#879880"
          />
          {/* Ceramic Cylinder Pot */}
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

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 below-fold-section relative bg-[#FBF8F3] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle Paper / Linen Surface Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(rgba(26, 23, 21, 0.035) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <Container size="wide" className="relative z-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
          {/* Restrained Ceramic Accent Behind Upper-Left Directory */}
          <RestrainedCeramicPotAccent />

          {/* LEFT SIDE — Physical Linen Project Directory */}
          <Reveal direction="right" distance={24} className="relative z-10 lg:col-span-5">
            <div className="relative">
              {/* Layered Paper Stack Edges (Right & Bottom Thickness) */}
              <div
                className="pointer-events-none absolute -bottom-2 left-2 right-0 h-2.5 bg-[#F8F4EC] border-x border-b border-[rgba(26,23,21,0.14)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-1 left-1 right-0 h-1.5 bg-[#FBF8F3] border-x border-b border-[rgba(26,23,21,0.12)]"
                aria-hidden="true"
              />

              {/* Linen Hardcover Surface */}
              <div
                className="relative bg-[#F5EFE6] border border-[rgba(26,23,21,0.16)] shadow-[0_24px_50px_-18px_rgba(26,23,21,0.16)] p-8 sm:p-10 lg:p-12 lg:pr-14 min-h-[460px] lg:min-h-[540px] flex flex-col justify-between"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(26,23,21,0.015) 0px, rgba(26,23,21,0.015) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, rgba(26,23,21,0.015) 0px, rgba(26,23,21,0.015) 1px, transparent 1px, transparent 3px)",
                }}
              >
                {/* Left Blind-Debossed Spine Hinge Crease */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-4 w-px bg-[rgba(26,23,21,0.12)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#1A1715]/[0.06] to-transparent"
                  aria-hidden="true"
                />

                {/* Terracotta Silk Bookmark Ribbon */}
                <div
                  className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[26px] z-20"
                  aria-hidden="true"
                >
                  <svg width="16" height="28" viewBox="0 0 16 28" fill="none">
                    <path d="M0 0H16V28L8 21L0 28V0Z" fill="#C85A32" />
                    <path d="M0 0H16V3H0V0Z" fill="#B34A24" />
                  </svg>
                </div>

                {/* Top Cover Emblem & Label */}
                <div className="relative z-10 pl-3 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <VuqentraLogo variant="light" />
                    <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5C544D]/75">
                      No. 01
                    </span>
                  </div>

                  <div className="h-px w-full bg-[rgba(26,23,21,0.14)]" />

                  <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#B34A24]">
                    Project Directory
                  </div>
                </div>

                {/* Center Editorial Serif Cover Statement */}
                <div className="relative z-10 pl-3 py-6">
                  <h2 className="font-serif text-3xl sm:text-[2.2rem] lg:text-[2.35rem] font-normal text-[#1A1715] leading-[1.2] tracking-[-0.02em]">
                    &ldquo;Tell us about your idea and let&rsquo;s build it{" "}
                    <span className="italic text-[#C85A32]">together.</span>&rdquo;
                  </h2>
                </div>

                {/* Bottom Studio Details & Direct Contact */}
                <div className="relative z-10 pl-3 pt-5 border-t border-[rgba(26,23,21,0.14)] space-y-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href="mailto:hello@vuqentra.com"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#1A1715] hover:text-[#B34A24] transition-colors no-underline"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C85A32]" strokeWidth={1.8} />
                      <span>hello@vuqentra.com</span>
                    </a>
                    <a
                      href="https://wa.me/919179176239"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#1A1715] hover:text-[#B34A24] transition-colors no-underline"
                    >
                      <MessageCircle
                        className="w-3.5 h-3.5 text-[#C85A32]"
                        strokeWidth={1.8}
                      />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>

                  <div className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#5C544D]/75">
                    Vuqentra Studio &bull; Creative Brief
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT SIDE — Realistic Landscape Tablet */}
          <Reveal
            direction="left"
            distance={24}
            delay={0.12}
            className="relative z-20 lg:col-span-7 lg:-ml-6"
          >
            {/* Outer Chamfered Aluminum Tablet Edge */}
            <div className="rounded-[26px] p-[3px] bg-gradient-to-br from-[#D6CFC5] via-[#9E958A] to-[#6E665E] shadow-[0_32px_70px_-18px_rgba(26,23,21,0.28)]">
              {/* Matte Espresso Screen Bezel */}
              <div className="relative rounded-[23px] bg-[#1A1715] p-3 sm:p-4 lg:p-[18px]">
                {/* Landscape Bezel Camera Dot */}
                <span
                  className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/15"
                  aria-hidden="true"
                />

                {/* Subtle Glass Reflection Sheen */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[23px]"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 28%, transparent 100%)",
                  }}
                />

                {/* Tablet Screen UI Canvas */}
                <div className="relative z-10 rounded-[14px] bg-white p-5 sm:p-7 lg:p-8">
                  <div className="pb-5 mb-5 border-b border-[rgba(26,23,21,0.08)] space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-[1.85rem] font-normal tracking-tight text-[#1A1715]">
                      Start Your Project
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#5C544D] leading-relaxed max-w-lg">
                      Have an idea, a project, or a business need? Share a few details
                      and our team will get back to you shortly.
                    </p>
                  </div>

                  <InquiryForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
