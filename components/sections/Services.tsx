import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";

interface CapabilityRow {
  num: string;
  title: string;
  description: string;
  href: string;
}

const WHAT_WE_DO_ITEMS: CapabilityRow[] = [
  {
    num: "01",
    title: "Custom Software",
    description:
      "Tailored web applications, internal portals, and business software engineered around how your team actually works.",
    href: "/services",
  },
  {
    num: "02",
    title: "SaaS Platforms",
    description:
      "Multi-tenant architecture, subscription billing, permissions, and reliable dashboards built to scale with your product.",
    href: "/services",
  },
  {
    num: "03",
    title: "WordPress & WooCommerce",
    description:
      "Bespoke themes, structured block publishing, and fast WooCommerce stores that your team can manage effortlessly.",
    href: "/services",
  },
  {
    num: "04",
    title: "E-commerce",
    description:
      "End-to-end online storefronts designed for clean product discovery, reliable inventory sync, and smooth checkout.",
    href: "/services",
  },
  {
    num: "05",
    title: "Integrations",
    description:
      "Connect payments, accounting, WhatsApp, shipping, and business APIs so manual data entry disappears.",
    href: "/services",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 below-fold-section bg-[#F5EFE6] border-y border-[rgba(26,23,21,0.08)] py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide">
        {/* Split Asymmetric Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-14 sm:mb-16">
            <div className="lg:col-span-5 pt-1">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5C544D]">
                  What We Do
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-[-0.02em] text-[#1A1715] leading-[1.08]">
                The right build for{" "}
                <span className="italic text-[#C85A32]">where you&rsquo;re going.</span>
              </h2>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#5C544D] max-w-2xl">
                From custom software and scalable SaaS platforms to WordPress websites,
                WooCommerce stores, and system integrations &mdash; built with clarity and
                long-term maintainability.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Hairline-Separated Editorial Capabilities Index */}
        <StaggerGroup
          staggerDelay={0.07}
          className="border-t border-[rgba(26,23,21,0.12)]"
        >
          {WHAT_WE_DO_ITEMS.map((item) => (
            <StaggerItem key={item.num} yOffset={16}>
              <Link
                href={item.href}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center py-7 sm:py-8 border-b border-[rgba(26,23,21,0.12)] transition-all duration-300 hover:bg-[#EFE7DA]/65 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl no-underline"
              >
                {/* Left: Index Number + Capability Title */}
                <div className="lg:col-span-5 flex items-baseline gap-5 sm:gap-7 transition-transform duration-300 group-hover:translate-x-1.5">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#B34A24] shrink-0">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal tracking-tight text-[#1A1715] group-hover:text-[#B34A24] transition-colors">
                    {item.title}
                  </h3>
                </div>

                {/* Middle: Plain-Language Summary */}
                <div className="lg:col-span-6 pl-9 sm:pl-12 lg:pl-0">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#5C544D] max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Right: Minimal Arrow Indicator */}
                <div className="hidden lg:flex lg:col-span-1 justify-end">
                  <span className="w-10 h-10 rounded-full border border-[rgba(26,23,21,0.16)] bg-[#FBF8F3]/60 text-[#1A1715] group-hover:bg-[#C85A32] group-hover:border-[#C85A32] group-hover:text-white flex items-center justify-center transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
