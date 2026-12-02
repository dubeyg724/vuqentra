import React from "react";

const MARQUEE_ITEMS = [
  "POS, INVENTORY & AUTOMATION",
  "INTEGRATIONS & BUSINESS SYSTEMS",
  "MOBILE APPS & AUTOMATIONS",
  "CUSTOM SOFTWARE & SAAS",
  "WORDPRESS & WOOCOMMERCE",
];

function MarqueeTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className={`flex items-center shrink-0 ${duplicate ? "marquee-duplicate" : ""}`}
    >
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center shrink-0">
          <span
            aria-hidden="true"
            className="mx-6 sm:mx-8 text-[#C85A32] text-xs font-semibold leading-none select-none"
          >
            &#10035;
          </span>
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#1A1715]/80 whitespace-nowrap">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TrustBar() {
  return (
    <section
      aria-label="Capabilities we design and build"
      className="relative w-full bg-[#F5EFE6] border-y border-[rgba(26,23,21,0.09)] py-4 sm:py-4.5 overflow-hidden select-none pause-marquee"
    >
      {/* Left & Right Warm Sand Edge Masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10"
        style={{ background: "linear-gradient(to right, #F5EFE6, transparent)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10"
        style={{ background: "linear-gradient(to left, #F5EFE6, transparent)" }}
        aria-hidden="true"
      />

      <div className="flex items-center w-max animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack duplicate />
      </div>
    </section>
  );
}
