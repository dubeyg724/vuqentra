"use client";

import React from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Search,
  ShoppingBag,
  Sliders,
  Star,
  Utensils,
} from "lucide-react";

/**
 * 01 — Business & Corporate Website Mockup
 */
export function CorporateMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      {/* Browser Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">acmeconsulting.com</span>
        </div>
        <span className="text-[9px] text-[#71645A] uppercase">Corporate Enterprise</span>
      </div>

      {/* Website Body */}
      <div className="p-4 space-y-3 flex-1 overflow-hidden bg-gradient-to-b from-white to-[#FAF6F0]">
        <div className="flex items-center justify-between border-b border-[#302B27]/6 pb-2">
          <span className="font-serif font-bold text-sm text-[#302B27] tracking-tight">
            ACME PARTNERS
          </span>
          <div className="flex items-center gap-3 text-[10px] text-[#71645A]">
            <span>Services</span>
            <span>Advisory</span>
            <span className="px-2 py-0.5 rounded-full bg-[#B96545] text-white">Contact</span>
          </div>
        </div>

        <div className="space-y-1 pt-1">
          <div className="font-mono text-[9px] text-[#B96545] font-semibold tracking-wider uppercase">
            STRATEGIC ADVISORY
          </div>
          <div className="font-serif text-base sm:text-lg font-medium text-[#302B27] leading-tight">
            Engineering sustainable corporate growth for market leaders.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="p-2.5 rounded-xl bg-white border border-[#302B27]/8 space-y-1">
            <div className="text-[10px] font-serif font-medium text-[#302B27]">Enterprise Advisory</div>
            <p className="text-[9px] text-[#71645A] line-clamp-2">
              Transforming core operations with measurable commercial value.
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-white border border-[#302B27]/8 space-y-1">
            <div className="text-[10px] font-serif font-medium text-[#302B27]">M&amp;A Integration</div>
            <p className="text-[9px] text-[#71645A] line-clamp-2">
              Seamless organizational synergy and tech consolidation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 02 — WordPress Content & Magazine Website Mockup
 */
export function WordPressMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">thejournal.editorial.co</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase">WordPress Publisher</span>
      </div>

      <div className="p-4 space-y-3 flex-1 overflow-hidden bg-white">
        <div className="text-center border-b border-[#302B27]/8 pb-2">
          <div className="font-serif text-lg font-bold tracking-tight text-[#302B27]">
            THE MODERN JOURNAL
          </div>
          <div className="text-[9px] font-mono text-[#71645A]">ARCHITECTURE &bull; CULTURE &bull; DESIGN</div>
        </div>

        <div className="relative rounded-xl overflow-hidden aspect-[16/8] bg-[#E8DCCB]">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
            alt="Editorial Architecture Article"
            fill
            sizes="300px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2.5">
            <span className="font-serif text-white text-xs font-medium leading-snug">
              Rethinking Minimalist Living Spaces in 2026
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#71645A]">
          <span>By Elena Rossi &bull; 6 min read</span>
          <span className="text-[#B96545] font-semibold">Gutenberg Block Layout</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — E-commerce & Online Store Mockup
 */
export function EcommerceMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">atelier-botanics.store/shop</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <ShoppingBag className="w-3 h-3" /> E-commerce
        </span>
      </div>

      <div className="p-3.5 space-y-2.5 flex-1 overflow-hidden bg-[#FAF6F0]/60">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#302B27]/8">
          <span className="font-serif font-bold text-xs text-[#302B27]">ATELIER STORE</span>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B96545] text-white text-[9px] font-mono">
            <span>Bag (2)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Product 1 */}
          <div className="p-2 rounded-xl bg-white border border-[#302B27]/8 space-y-1.5 shadow-2xs">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-[#E8DCCB]">
              <Image
                src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=400&q=80"
                alt="Ceramic Vase"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
            <div className="font-medium text-[10px] text-[#302B27] truncate">Terracotta Vessel</div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-mono font-bold text-[#B96545]">$48.00</span>
              <span className="text-[8px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded">In Stock</span>
            </div>
          </div>

          {/* Product 2 */}
          <div className="p-2 rounded-xl bg-white border border-[#302B27]/8 space-y-1.5 shadow-2xs">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-[#E8DCCB]">
              <Image
                src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80"
                alt="Woven Linen Tote"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
            <div className="font-medium text-[10px] text-[#302B27] truncate">Artisan Linen Tote</div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-mono font-bold text-[#B96545]">$62.00</span>
              <span className="text-[8px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded">Cart</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Restaurant & Hospitality Website Mockup
 */
export function RestaurantMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">osteriatoscana.dining/menu</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <Utensils className="w-3 h-3" /> Dining
        </span>
      </div>

      <div className="p-3.5 space-y-3 flex-1 overflow-hidden bg-white">
        <div className="relative rounded-xl overflow-hidden aspect-[16/8] bg-[#E8DCCB]">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
            alt="Warm Restaurant Atmosphere"
            fill
            sizes="300px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-2.5 text-white">
            <span className="font-serif text-sm font-medium">Osteria Toscana</span>
            <span className="text-[9px] font-mono text-[#D5A98C]">Handmade Pasta &bull; Wood-Fired Hearth</span>
          </div>
        </div>

        {/* Menu items list */}
        <div className="space-y-1.5 text-[10px]">
          <div className="flex justify-between border-b border-[#302B27]/6 pb-1">
            <span className="font-serif font-medium text-[#302B27]">Tagliolini al Tartufo</span>
            <span className="font-mono text-[#B96545]">$28</span>
          </div>
          <div className="flex justify-between border-b border-[#302B27]/6 pb-1">
            <span className="font-serif font-medium text-[#302B27]">Bistecca alla Fiorentina</span>
            <span className="font-mono text-[#B96545]">$64</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono bg-[#FAF6F0] p-2 rounded-lg border border-[#302B27]/8">
          <span className="text-[#71645A]">Online Table Reservations</span>
          <span className="text-[#B96545] font-semibold">Book a Table &rarr;</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 05 — Real Estate & Property Website Mockup
 */
export function RealEstateMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">solsticeproperties.luxury</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <MapPin className="w-3 h-3" /> Real Estate
        </span>
      </div>

      <div className="p-3.5 space-y-2.5 flex-1 overflow-hidden bg-white">
        <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8 text-[9px] font-mono text-[#71645A]">
          <Search className="w-3 h-3 text-[#B96545]" />
          <span>Central Hills &bull; 3+ Beds &bull; $1.5M - $3M</span>
        </div>

        <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-[#E8DCCB]">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"
            alt="Luxury Property Villa"
            fill
            sizes="300px"
            className="object-cover"
          />
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#302B27]/80 backdrop-blur-xs text-white text-[9px] font-mono font-semibold">
            Featured Residence
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-serif font-medium text-xs text-[#302B27]">The Solstice Villa</span>
            <span className="font-mono font-bold text-xs text-[#B96545]">$1,850,000</span>
          </div>
          <div className="flex items-center gap-3 text-[9px] font-mono text-[#71645A]">
            <span>4 Beds</span>
            <span>&bull;</span>
            <span>3.5 Baths</span>
            <span>&bull;</span>
            <span>3,400 sq.ft</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 06 — Portfolio & Personal Website Mockup
 */
export function PortfolioMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">marcusvance.studio/work</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <Star className="w-3 h-3" /> Portfolio
        </span>
      </div>

      <div className="p-4 space-y-3 flex-1 overflow-hidden bg-white flex flex-col justify-between">
        <div className="space-y-1">
          <div className="font-mono text-[9px] text-[#B96545] uppercase tracking-widest font-semibold">
            SELECTED WORKS &bull; 2026
          </div>
          <div className="font-serif text-base font-normal text-[#302B27] leading-tight">
            Art direction and visual systems for ambitious cultural institutions.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-[#E8DCCB]">
            <Image
              src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80"
              alt="Editorial Portfolio Case"
              fill
              sizes="200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-2 text-white text-[9px] font-mono">
              Brand Identity 01
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-[#E8DCCB]">
            <Image
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&q=80"
              alt="Packaging Case"
              fill
              sizes="200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-end p-2 text-white text-[9px] font-mono">
              Packaging Design 02
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#71645A] pt-1 border-t border-[#302B27]/8">
          <span>Creative Archive</span>
          <span className="text-[#B96545]">View Case Studies &rarr;</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 07 — Booking & Appointment Website Mockup
 */
export function BookingMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">zenithstudio.schedule/book</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <Calendar className="w-3 h-3" /> Booking
        </span>
      </div>

      <div className="p-3.5 space-y-2.5 flex-1 overflow-hidden bg-white">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#302B27]/8">
          <span className="font-serif font-medium text-xs text-[#302B27]">Select Session Time</span>
          <span className="font-mono text-[9px] text-[#B96545] font-semibold">60 Mins &bull; $150</span>
        </div>

        {/* Date Selector Pills */}
        <div className="grid grid-cols-4 gap-1.5 text-center font-mono">
          <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8">
            <div className="text-[8px] text-[#71645A]">WED</div>
            <div className="text-xs font-bold text-[#302B27]">18</div>
          </div>
          <div className="p-1.5 rounded-lg bg-[#B96545] text-white">
            <div className="text-[8px] text-white/80">THU</div>
            <div className="text-xs font-bold text-white">19</div>
          </div>
          <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8">
            <div className="text-[8px] text-[#71645A]">FRI</div>
            <div className="text-xs font-bold text-[#302B27]">20</div>
          </div>
          <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8">
            <div className="text-[8px] text-[#71645A]">SAT</div>
            <div className="text-xs font-bold text-[#302B27]">21</div>
          </div>
        </div>

        {/* Slot Buttons */}
        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono">
          <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8 flex items-center justify-between">
            <span>10:00 AM</span>
            <span className="text-emerald-700 font-bold">Open</span>
          </div>
          <div className="p-2 rounded-lg bg-[#FAF6F0] border border-[#302B27]/8 flex items-center justify-between">
            <span>02:30 PM</span>
            <span className="text-emerald-700 font-bold">Open</span>
          </div>
        </div>

        <div className="p-2 rounded-xl bg-[#E8DCCB]/60 flex items-center justify-between text-[9px] font-mono">
          <span className="text-[#302B27]">Instant WhatsApp Confirmation</span>
          <span className="text-[#B96545] font-semibold">Proceed &rarr;</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 08 — Custom Website & Web Application Mockup
 */
export function CustomMockup() {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#302B27]/10 flex flex-col text-[#302B27] select-none overflow-hidden text-xs">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#FAF6F0] border-b border-[#302B27]/8 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#B96545]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DCCB]" />
          <span className="ml-2 text-[10px] text-[#71645A]">app.finpulse.internal/calculator</span>
        </div>
        <span className="text-[9px] text-[#B96545] uppercase flex items-center gap-1">
          <Sliders className="w-3 h-3" /> Custom Logic
        </span>
      </div>

      <div className="p-3.5 space-y-2.5 flex-1 overflow-hidden bg-white">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#302B27]/8">
          <span className="font-serif font-medium text-xs text-[#302B27]">
            Commercial ROI Simulation Engine
          </span>
          <span className="text-[9px] font-mono text-[#B96545]">Interactive</span>
        </div>

        <div className="space-y-1.5 bg-[#FAF6F0] p-2.5 rounded-xl border border-[#302B27]/8">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="text-[#71645A]">Monthly Transactions:</span>
            <span className="font-bold text-[#302B27]">45,000 tx/mo</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#E8DCCB] overflow-hidden">
            <div className="w-3/4 h-full bg-[#B96545] rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
          <div className="p-2 rounded-lg bg-white border border-[#302B27]/8">
            <div className="text-[#71645A]">Estimated Yield</div>
            <div className="text-xs font-bold text-[#B96545] mt-0.5">$38,400</div>
          </div>
          <div className="p-2 rounded-lg bg-white border border-[#302B27]/8">
            <div className="text-[#71645A]">Processing Speed</div>
            <div className="text-xs font-bold text-[#302B27] mt-0.5">&lt; 14 ms</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-[#71645A]">
          <span>Custom Logic Engine</span>
          <span className="text-[#B96545] font-semibold">Export Report &rarr;</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Mockup Dispatcher Component
 */
export function WebsitePreviewDispatcher({ type }: { type: string }) {
  switch (type) {
    case "corporate":
      return <CorporateMockup />;
    case "wordpress":
      return <WordPressMockup />;
    case "ecommerce":
      return <EcommerceMockup />;
    case "restaurant":
      return <RestaurantMockup />;
    case "realestate":
      return <RealEstateMockup />;
    case "portfolio":
      return <PortfolioMockup />;
    case "booking":
      return <BookingMockup />;
    case "custom":
    default:
      return <CustomMockup />;
  }
}
