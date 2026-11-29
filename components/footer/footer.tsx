"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui/container";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full select-none section-dark-editorial border-t border-dark-hairline py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Subtle warm ambient glow */}
      <div
        className="pointer-events-none absolute -left-32 -top-24 w-[460px] h-[460px] rounded-full dark-ambient-glow blur-3xl opacity-75"
        aria-hidden="true"
      />

      <Container size="wide">
        <div className="relative z-10">
          {/* Top Meta Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 sm:pb-10">
            <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-dark-muted">
              SOFTWARE &bull; WEBSITES &bull; ECOMMERCE
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full dark-editorial-pill text-[11px] font-mono tracking-[0.2em] uppercase hover-border-terracotta transition-colors self-start sm:self-auto no-underline"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta-accent" />
              <span>ACCEPTING NEW PROJECTS</span>
            </Link>
          </div>

          {/* Monumental Brand Wordmark */}
          <div className="pb-12 sm:pb-16">
            <Link
              href="/"
              className="inline-block footer-wordmark text-ivory no-underline"
            >
              Vuqentra<span className="text-terracotta-accent">.</span>
            </Link>
          </div>

          {/* Hairline Divider + Navigation & Back to Top */}
          <div className="pt-8 border-t border-dark-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm text-dark-body"
            >
              <Link href="/work" className="hover-text-ivory transition-colors no-underline">
                Work
              </Link>
              <Link href="/solutions" className="hover-text-ivory transition-colors no-underline">
                Solutions
              </Link>
              <Link href="/services" className="hover-text-ivory transition-colors no-underline">
                Services
              </Link>
              <Link href="/about" className="hover-text-ivory transition-colors no-underline">
                About
              </Link>
              <Link href="/#contact" className="hover-text-ivory transition-colors no-underline">
                Contact
              </Link>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full dark-editorial-pill flex items-center justify-center text-ivory hover-bg-terracotta transition-all cursor-pointer self-end sm:self-auto shrink-0"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Legal / Studio Note */}
          <div className="pt-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <p className="text-xs text-dark-muted max-w-xl leading-relaxed">
              &copy; 2026 Vuqentra &mdash; a small software &amp; digital product studio.
              All interfaces shown on this page are illustrative concepts with sample
              data, not client results.
            </p>

            <a
              href="mailto:inquiries@vuqentra.com"
              className="font-mono text-xs text-dark-muted hover-text-ivory transition-colors no-underline shrink-0"
            >
              inquiries@vuqentra.com
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
