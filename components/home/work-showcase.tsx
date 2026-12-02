import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import {
  FeaturedStorefrontMockup,
  OperationsDashboardMockup,
  TravelPlatformMockup,
} from "@/components/home/work-mockups";

export function HomeWorkShowcase() {
  return (
    <section
      id="work"
      className="scroll-mt-24 below-fold-section bg-[#FBF8F3] py-20 sm:py-28 lg:py-32"
    >
      <Container size="wide">
        {/* Split Asymmetric Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-12 sm:mb-16">
            <div className="lg:col-span-5 pt-1">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C85A32]" aria-hidden="true" />
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#5C544D]">
                  Selected Work
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.06]">
                Making complex work
                <br />
                <span className="italic text-[#C85A32]">feel simple.</span>
              </h2>

              <Link
                href="/work"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B34A24] hover:text-[#1A1715] transition-colors no-underline pb-1 border-b border-[#B34A24]/40 hover:border-[#1A1715] self-start sm:self-end shrink-0"
              >
                <span>View all work</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Showcase Composition */}
        <div className="space-y-12 lg:space-y-16">
          {/* Featured Full-Width Storefront Concept: Maison Terracotta */}
          <Reveal>
            <Link
              href="/work/artisan-ecommerce-store"
              className="group block no-underline space-y-6"
            >
              <FeaturedStorefrontMockup />

              {/* 3-Column Editorial Metadata Strip */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start pt-1">
                <div className="md:col-span-4">
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
                    Illustrative Concept
                  </span>
                </div>

                <div className="md:col-span-4 space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-[#1A1715] group-hover:text-[#B34A24] transition-colors">
                    Maison Terracotta &mdash; Editorial Storefront
                  </h3>
                  <p className="text-xs text-[#5C544D]">
                    WooCommerce &middot; Next.js &middot; Stripe Checkout
                  </p>
                </div>

                <div className="md:col-span-4 flex items-center justify-between gap-4">
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#5C544D]">
                    Artisanal homeware storefront built for fast variant discovery,
                    cart drawer speed, and direct checkout.
                  </p>
                  <ArrowRight className="w-4 h-4 text-[#B34A24] shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Paired Case Study Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Left Card: StrategyBugs */}
            <Reveal delay={0.06}>
              <Link
                href="/work"
                className="group block no-underline space-y-5"
              >
                <OperationsDashboardMockup />

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
                    Relevant Team Experience
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-normal tracking-tight text-[#1A1715] group-hover:text-[#B34A24] transition-colors">
                    StrategyBugs &mdash; Studio Operations SaaS
                  </h3>
                  <p className="text-xs text-[#5C544D]">
                    Node.js &middot; React &middot; PostgreSQL &middot; Xero Payroll API
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* Right Card: Solace Wellness */}
            <Reveal delay={0.14}>
              <Link
                href="/work/booking-appointment-platform"
                className="group block no-underline space-y-5"
              >
                <TravelPlatformMockup />

                <div className="space-y-1.5">
                  <span className="block text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C85A32]">
                    Illustrative Concept
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-normal tracking-tight text-[#1A1715] group-hover:text-[#B34A24] transition-colors">
                    Solace Wellness &mdash; Booking Platform
                  </h3>
                  <p className="text-xs text-[#5C544D]">
                    Next.js &middot; TypeScript &middot; Practitioner Scheduling &amp; WhatsApp Alerts
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
