import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { VuqentraLogo } from "@/components/ui/vuqentra-logo";
import { NewsletterBox } from "@/components/footer/newsletter-box";
import { ScrollToTopButton } from "@/components/footer/scroll-to-top-button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

const STUDIO_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

const PRODUCT_ITEMS = [
  { name: "Stayora", category: "Hospitality" },
  { name: "CrewTaskFlow", category: "Team Ops" },
  { name: "MyPOS", category: "Retail POS" },
  { name: "Squadora", category: "Coordination" },
];

export function Footer() {
  return (
    <footer className="relative w-full bg-[#1A1715] text-[#FBF8F3] border-t border-white/10 pt-16 pb-10 sm:pt-20 sm:pb-12 overflow-hidden">
      {/* Soft Terracotta Ambient Depth */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-[#C85A32]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        {/* Top Editorial Conversion & Availability Bar */}
        <Reveal>
          <div className="pb-12 sm:pb-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#FBF8F3]/65">
                  Vuqentra Studio
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal tracking-[-0.02em] text-[#FBF8F3] leading-[1.1]">
                Software built for the{" "}
                <span className="italic text-[#D5A98C]">long run.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/12 text-xs text-[#FBF8F3]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32] animate-pulse" aria-hidden="true" />
                <span>Accepting new projects</span>
              </span>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B34A24] text-white text-xs font-semibold transition-all duration-200 no-underline hover:-translate-y-0.5"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Middle Navigation & Studio Columns */}
        <StaggerGroup
          staggerDelay={0.07}
          className="py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-white/10"
        >
          {/* Brand & Direct Contact */}
          <StaggerItem className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center no-underline">
              <VuqentraLogo variant="dark" />
            </Link>

            <p className="text-sm leading-relaxed text-[#FBF8F3]/65 max-w-sm">
              Independent digital product and software studio designing custom web apps,
              SaaS platforms, WordPress &amp; WooCommerce stores, and our own software.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-1 text-xs">
              <a
                href="mailto:hello@vuqentra.com"
                className="inline-flex items-center gap-2 text-[#FBF8F3]/80 hover:text-[#D5A98C] transition-colors no-underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>hello@vuqentra.com</span>
              </a>
              <a
                href="https://wa.me/919179176239"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FBF8F3]/80 hover:text-[#D5A98C] transition-colors no-underline"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </StaggerItem>

          {/* Studio Links */}
          <StaggerItem className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#FBF8F3]/50">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FBF8F3]/75">
              {STUDIO_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FBF8F3] transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Products */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#FBF8F3]/50">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_ITEMS.map((product) => (
                <li key={product.name}>
                  <Link
                    href="/#products"
                    className="group flex items-center justify-between gap-2 text-[#FBF8F3]/75 hover:text-[#FBF8F3] transition-colors no-underline max-w-[230px]"
                  >
                    <span>{product.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#D5A98C]">
                      In dev
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Newsletter */}
          <StaggerItem className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#FBF8F3]/50">
              Stay in the loop
            </h3>
            <p className="text-sm leading-relaxed text-[#FBF8F3]/65">
              Occasional release notes as our products launch.
            </p>
            <NewsletterBox />
          </StaggerItem>
        </StaggerGroup>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FBF8F3]/50">
          <div>
            &copy; 2026 Vuqentra &mdash; Digital Product &amp; Software Studio. All rights
            reserved.
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden md:inline text-[#FBF8F3]/40">
              Remote-first studio
            </span>
            <ScrollToTopButton />
          </div>
        </div>
      </Container>
    </footer>
  );
}
