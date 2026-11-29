import React from "react";
import { Container } from "@/components/ui/container";

const PLATFORMS = [
  { name: "WordPress", symbol: "W" },
  { name: "WooCommerce", symbol: "✦" },
  { name: "Next.js", symbol: "▲" },
  { name: "React", symbol: "⚛" },
  { name: "TypeScript", symbol: "TS" },
  { name: "Stripe", symbol: "⚡" },
  { name: "Node.js", symbol: "■" },
  { name: "PostgreSQL", symbol: "❖" },
  { name: "Tailwind CSS", symbol: "≈" },
];

export function TrustBar() {
  return (
    <section
      aria-label="Platforms and technologies we build with"
      className="w-full border-y border-ink-subtle bg-sand py-5 sm:py-6 select-none overflow-hidden pause-marquee"
    >
      <Container size="wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
          {/* Explicit Technology Label */}
          <div className="shrink-0 text-[11px] font-mono tracking-[0.22em] text-ink-muted uppercase font-semibold flex items-center gap-2.5">
            <span>Platforms &amp; technologies we build with</span>
            <span className="w-4 h-px bg-terracotta-accent hidden md:inline-block" aria-hidden="true" />
          </div>

          {/* Marquee Container with Warm Sand Edge Masks & CSS Reduced-Motion Fallback */}
          <div className="relative overflow-hidden w-full flex-1" tabIndex={0}>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 z-10"
              style={{ background: "linear-gradient(to right, var(--hp-sand), transparent)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 z-10"
              style={{ background: "linear-gradient(to left, var(--hp-sand), transparent)" }}
              aria-hidden="true"
            />

            <div className="flex items-center gap-8 sm:gap-12 lg:gap-14 animate-marquee">
              {PLATFORMS.map((item) => (
                <div
                  key={`a-${item.name}`}
                  className="group flex items-center gap-2 text-sm sm:text-base font-serif font-medium text-espresso-ink opacity-85 hover:opacity-100 hover-terracotta transition-colors cursor-default shrink-0"
                >
                  <span className="text-xs font-mono text-ink-muted group-hover-terracotta transition-colors">
                    {item.symbol}
                  </span>
                  <span className="tracking-tight">{item.name}</span>
                </div>
              ))}
              {PLATFORMS.map((item) => (
                <div
                  key={`b-${item.name}`}
                  aria-hidden="true"
                  className="marquee-duplicate group flex items-center gap-2 text-sm sm:text-base font-serif font-medium text-espresso-ink opacity-85 hover:opacity-100 hover-terracotta transition-colors cursor-default shrink-0"
                >
                  <span className="text-xs font-mono text-ink-muted group-hover-terracotta transition-colors">
                    {item.symbol}
                  </span>
                  <span className="tracking-tight">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
