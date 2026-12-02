import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

interface StudioCtaBandProps {
  eyebrow?: string;
  headline: React.ReactNode;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  tone?: "dark" | "sand";
}

/**
 * Shared conversion band used across Services and About pages.
 */
export function StudioCtaBand({
  eyebrow = "Get Started",
  headline,
  description,
  ctaLabel = "Start a project",
  ctaHref = "/contact",
  tone = "dark",
}: StudioCtaBandProps) {
  const isDark = tone === "dark";

  return (
    <section
      className={`py-16 sm:py-24 ${
        isDark
          ? "bg-[#1A1715] text-[#FBF8F3] border-t border-white/10"
          : "bg-[#F5EFE6] text-[#1A1715] border-t border-[rgba(26,23,21,0.1)]"
      }`}
    >
      <Container size="wide">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" aria-hidden="true" />
              <span
                className={`text-[11px] font-sans font-semibold uppercase tracking-[0.2em] ${
                  isDark ? "text-[#D5A98C]" : "text-[#B34A24]"
                }`}
              >
                {eyebrow}
              </span>
            </div>

            <h2
              className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-[-0.02em] leading-[1.12] ${
                isDark ? "text-[#FBF8F3]" : "text-[#1A1715]"
              }`}
            >
              {headline}
            </h2>

            {description && (
              <p
                className={`text-sm sm:text-base leading-relaxed max-w-xl mx-auto ${
                  isDark ? "text-[#FBF8F3]/70" : "text-[#5C544D]"
                }`}
              >
                {description}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-sm font-semibold shadow-xs transition-all duration-200 no-underline hover:-translate-y-0.5"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
