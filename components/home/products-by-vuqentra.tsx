"use client";

import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/container";

interface SecondaryProduct {
  num: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  icon: typeof ClipboardCheck;
  domainLabel: string;
  image: string;
  alt: string;
}

const BOOKITSTAYS_HIGHLIGHTS = [
  "Property, room & bed allocation",
  "Resident onboarding & digital leases",
  "Automated rent ledger & receipts",
  "Maintenance tickets & staff roles",
];

const SECONDARY_PRODUCTS: SecondaryProduct[] = [
  {
    num: "02",
    name: "CrewTaskFlow",
    category: "Workforce & Scheduling",
    description:
      "A structured workspace for assigning jobs, managing shift schedules, and keeping field crews and coordinators aligned.",
    highlights: ["Shift timeline", "Job assignment", "Crew check-ins"],
    icon: ClipboardCheck,
    domainLabel: "crewtaskflow.app/employer",
    image: "/images/products/crewtaskflow.png",
    alt: "CrewTaskFlow employer operations dashboard showing active tasks and team overview",
  },
  {
    num: "03",
    name: "MyPOS",
    category: "Point of Sale",
    description:
      "A fast touch point-of-sale system for retail counters and restaurant service with clean order tickets and catalog sync.",
    highlights: ["Touch register", "Split tickets", "Catalog sync"],
    icon: ShoppingBag,
    domainLabel: "mypos.app/register",
    image: "/images/products/mypos.png",
    alt: "MyPOS retail checkout interface with product catalog, order cart, and payment controls",
  },
  {
    num: "04",
    name: "Squadora",
    category: "Sports & Turf Operations",
    description:
      "A booking and operations platform for sports clubs and turf venues to coordinate pitches, match slots, players, and memberships.",
    highlights: ["Pitch calendar", "Match slots", "Club rosters"],
    icon: Trophy,
    domainLabel: "squadora.app",
    image: "/images/products/squadora.png",
    alt: "Squadora cricket club and turf management workspace showing match split settlement and UPI dues tracking",
  },
];

function BrowserWindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-espresso-ink opacity-20" />
      <span className="w-2 h-2 rounded-full bg-espresso-ink opacity-20" />
      <span className="w-2 h-2 rounded-full bg-terracotta-accent opacity-75" />
    </div>
  );
}

function BookitStaysShowcasePreview({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="group relative rounded-2xl bg-sand border border-ink-subtle p-3.5 sm:p-5 overflow-hidden">
      {/* Desktop App Screenshot Frame */}
      <div className="rounded-xl bg-white border border-ink-subtle shadow-md overflow-hidden">
        <div className="px-3.5 py-2 bg-paper border-b border-ink-subtle flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BrowserWindowDots />
            <span className="font-mono text-[10px] text-ink-muted truncate">
              bookitstays.app/dashboard
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white border border-ink-subtle font-mono text-[9px] text-espresso-ink shrink-0">
            Web + Mobile
          </span>
        </div>

        <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
          <Image
            src="/images/products/stayora-desktop.png"
            alt="BookitStays property management dashboard displaying occupancy trends, monthly collections, and recent resident activity"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className={`object-cover object-top ${
              reducedMotion ? "" : "transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            }`}
          />
        </div>
      </div>

      {/* Overlapping Mobile Responsive Preview Frame */}
      <div
        className={`hidden sm:block absolute bottom-8 right-5 w-[132px] lg:w-[144px] rounded-[20px] bg-espresso-ink p-1.5 shadow-xl border border-ink-subtle z-10 ${
          reducedMotion ? "" : "transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        }`}
      >
        <div className="mx-auto w-9 h-1 rounded-full bg-ivory opacity-25 mb-1.5" />
        <div className="relative w-full aspect-[9/19] rounded-[14px] overflow-hidden bg-white border border-ink-subtle">
          <Image
            src="/images/products/stayora-mobile.png"
            alt="BookitStays mobile dashboard layout preview"
            fill
            sizes="160px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-wider text-ink-muted px-0.5">
        <span>Illustrative preview &bull; Desktop &amp; mobile build</span>
        <span>Sample data</span>
      </div>
    </div>
  );
}

function SecondaryProductPreview({
  product,
  reducedMotion,
}: {
  product: SecondaryProduct;
  reducedMotion: boolean;
}) {
  return (
    <div className="rounded-2xl bg-paper border border-ink-subtle p-3 sm:p-3.5 space-y-2.5">
      <div className="rounded-xl bg-white border border-ink-subtle overflow-hidden shadow-xs">
        <div className="px-3 py-2 bg-sand border-b border-ink-subtle flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BrowserWindowDots />
            <span className="font-mono text-[10px] text-ink-muted truncate">
              {product.domainLabel}
            </span>
          </div>
          <span className="font-mono text-[9px] text-terracotta-accessible shrink-0">
            Preview
          </span>
        </div>

        <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className={`object-cover object-top ${
              reducedMotion ? "" : "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            }`}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-ink-muted px-0.5">
        <span>Illustrative preview</span>
        <span>Sample data</span>
      </div>
    </div>
  );
}

export function ProductsByVuqentra() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const editorialEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-ivory border-t border-ink-subtle py-20 sm:py-24 lg:py-28 select-none"
    >
      <Container size="wide">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: editorialEase }}
          className="mb-10 sm:mb-14 pb-8 border-b border-ink-subtle flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-4">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-accessible">
              <span className="w-2 h-2 rounded-full bg-terracotta-accent" aria-hidden="true" />
              <span>Products in Development</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-espresso-ink leading-[1.12]">
              Coming soon <span className="italic text-terracotta-accent">from Vuqentra</span>
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
              Alongside client engineering, we&rsquo;re building dedicated software products
              for property, workforce, retail, and sports businesses. Each product below is
              currently in active development.
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full btn-terracotta px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider no-underline shadow-sm hover:shadow-md self-start lg:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34A24]"
          >
            <span>Ask about early access</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Featured Product 01: BookitStays */}
        <motion.article
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="hp-card rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm mb-6 lg:mb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta-accessible">
                  <Building2 aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>01 &bull; Property Management</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sand border border-ink-subtle px-2.5 py-1 font-mono text-[10px] font-semibold text-espresso-ink">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-accent" aria-hidden="true" />
                  In development
                </span>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-espresso-ink tracking-tight">
                  BookitStays
                </h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  Rental property management and student accommodation booking, with tools for
                  residents, bookings, leases, payments, and maintenance.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-1 text-xs sm:text-sm text-espresso-ink">
                {BOOKITSTAYS_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      aria-hidden="true"
                      className="w-4 h-4 text-terracotta-accessible shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-ink-subtle flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Featured Product Preview
                </span>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-terracotta-accessible hover-text-espresso transition-colors no-underline"
                >
                  <span>Ask about early access</span>
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookitStaysShowcasePreview reducedMotion={shouldReduceMotion} />
            </div>
          </div>
        </motion.article>

        {/* Secondary Products Row: 02 CrewTaskFlow, 03 MyPOS, 04 Squadora */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SECONDARY_PRODUCTS.map((product, idx) => {
            const Icon = product.icon;
            return (
              <motion.article
                key={product.name}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: editorialEase,
                }}
                className="group hp-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover-border-terracotta hover:shadow-md"
              >
                <div className="space-y-4">
                  {/* Top Category & Honest In-Development Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta-accessible">
                      <Icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {product.num} &bull; {product.category}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sand border border-ink-subtle px-2.5 py-0.5 font-mono text-[9px] font-semibold text-espresso-ink">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-terracotta-accent"
                        aria-hidden="true"
                      />
                      In development
                    </span>
                  </div>

                  {/* Product Screenshot Preview */}
                  <SecondaryProductPreview
                    product={product}
                    reducedMotion={shouldReduceMotion}
                  />

                  {/* Name & Description */}
                  <div className="space-y-2 pt-1">
                    <h3 className="font-serif text-2xl font-normal text-espresso-ink tracking-tight">
                      {product.name}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-ink-subtle space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {product.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-paper border border-ink-subtle font-mono text-[10px] text-espresso-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Preview build
                    </span>
                    <Link
                      href="/#contact"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-terracotta-accessible hover-text-espresso transition-colors no-underline"
                    >
                      <span>Request early info</span>
                      <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
