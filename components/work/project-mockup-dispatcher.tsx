"use client";

import React from "react";
import {
  Building2,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import {
  BusinessDirectoryFrame,
  CrewTaskFlowBoardFrame,
  MyPosTabletFrame,
  RestaurantPosCounterFrame,
  SquadoraAnalyticsFrame,
  StayoraLaptopFrame,
  WeddingVenueFrame,
} from "@/components/work/work-preview-frames";

/**
 * 01 — Restaurant & Hospitality Website Visual
 */
export function RestaurantWebsiteVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      {/* Browser Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            aura.trattoria/reserve
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-semibold text-[10px] uppercase">
          Live Booking Engine
        </span>
      </div>

      {/* Main Showcase Canvas */}
      <div className="p-4 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        {/* Editorial Restaurant Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#302B27]/8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#B96545] font-semibold block">
              AUTUMN DEGUSTATION
            </span>
            <h4 className="text-xl sm:text-2xl font-serif text-[#302B27] font-normal italic">
              Aura Cucina &amp; Cantina
            </h4>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#302B27]/8 text-[#71645A]">
              Florence • Est. 2018
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#B96545] text-[#FFFFFF] font-semibold">
              Reserve Table
            </span>
          </div>
        </div>

        {/* Tasting Menu & Table Slot Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Menu Highlights (7 cols) */}
          <div className="sm:col-span-7 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 space-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#71645A] block">
              Featured Course
            </span>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-sm font-semibold text-[#302B27]">
                  Handmade Pappardelle al Cinghiale
                </p>
                <p className="text-[11px] text-[#71645A] mt-0.5">
                  Braised wild boar, aged juniper, Parmigiano Reggiano 36-mo
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#873F30]">€32</span>
            </div>
            <div className="pt-2 border-t border-[#302B27]/6 flex items-center justify-between text-[11px] text-[#71645A]">
              <span>Sommelier Pairing: Brunello di Montalcino 2016</span>
              <span className="text-[10px] text-[#B96545] font-semibold">Cellar Reserved</span>
            </div>
          </div>

          {/* Table Slot Picker (5 cols) */}
          <div className="sm:col-span-5 p-3.5 rounded-xl bg-[#FFFFFF] border border-[#302B27]/10 flex flex-col justify-between space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#873F30] font-semibold block">
              Today&apos;s Availability
            </span>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] border border-[#302B27]/6 text-[11px]">
                <span className="font-semibold text-[#302B27]">19:30 Table (2-4p)</span>
                <span className="text-[9px] bg-[#B96545]/15 text-[#873F30] px-1.5 py-0.5 rounded font-mono">
                  1 Slot Left
                </span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] border border-[#302B27]/6 text-[11px]">
                <span className="font-semibold text-[#302B27]">21:00 Table (2p)</span>
                <span className="text-[9px] bg-[#E8DCCB] text-[#302B27] px-1.5 py-0.5 rounded font-mono">
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barcode & Booking Confirmation Footer */}
      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#B96545]" />
          Instant WhatsApp Confirmation
        </span>
        <span className="font-semibold text-[#302B27]">Commission-Free</span>
      </div>
    </div>
  );
}

/**
 * 02 — E-commerce Store Visual
 */
export function EcommerceStoreVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            maison.terracotta/shop/ceramics
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#873F30]/10 text-[#873F30] font-semibold text-[10px]">
          P99 Latency: 16ms
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#71645A]">
              Sculptural Ceramics
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#302B27]">
              Maison Terracotta
            </h4>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#E8DCCB] text-[#302B27] font-mono text-[10px] font-semibold">
            Cart (2 Items • $265)
          </span>
        </div>

        {/* Product Cards Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6 space-y-2">
            <div className="h-24 rounded-lg bg-[#E8DCCB]/60 flex items-center justify-center text-[#B96545]">
              <ShoppingBag className="w-8 h-8 opacity-60" />
            </div>
            <div>
              <p className="font-serif font-semibold text-xs text-[#302B27]">
                Amphora Vase No. 04
              </p>
              <p className="text-[10px] text-[#71645A]">Hand-thrown unglazed clay</p>
            </div>
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="font-mono font-bold text-[#873F30]">$145</span>
              <span className="text-[9px] bg-[#B96545]/15 text-[#873F30] px-1.5 py-0.5 rounded">
                In Stock
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6 space-y-2">
            <div className="h-24 rounded-lg bg-[#D5A98C]/30 flex items-center justify-center text-[#873F30]">
              <Sparkles className="w-8 h-8 opacity-60" />
            </div>
            <div>
              <p className="font-serif font-semibold text-xs text-[#302B27]">
                Basin Vessel in Ochre
              </p>
              <p className="text-[10px] text-[#71645A]">Textured volcanic slip</p>
            </div>
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="font-mono font-bold text-[#873F30]">$120</span>
              <span className="text-[9px] bg-[#E8DCCB] text-[#302B27] px-1.5 py-0.5 rounded">
                Low Stock
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <CreditCard className="w-3.5 h-3.5 text-[#B96545]" />
          One-Click Stripe &amp; Apple Pay
        </span>
        <span className="font-semibold text-[#302B27]">Global Shipping Calc</span>
      </div>
    </div>
  );
}

/**
 * 03 — Property & Real Estate Website Visual
 */
export function PropertyWebsiteVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            aura.residences/floorplans
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-semibold text-[10px]">
          92% Reserved
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
              LUXURY DEVELOPMENT
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#302B27]">
              The Pavilions Residences
            </h4>
          </div>
          <span className="text-xs font-mono font-semibold text-[#873F30]">
            From $1.45M
          </span>
        </div>

        {/* Unit Selector Preview */}
        <div className="space-y-2">
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-[#B96545]" />
              <div>
                <p className="font-serif font-semibold text-xs text-[#302B27]">
                  Tower A • Penthouse 1802
                </p>
                <p className="text-[10px] text-[#71645A]">
                  3 Bed • 3.5 Bath • 2,850 sq ft • Private Terrace
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#E8DCCB] text-[#302B27] font-semibold">
              Available
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-[#71645A]" />
              <div>
                <p className="font-serif font-semibold text-xs text-[#302B27]">
                  Tower B • Garden Suite 204
                </p>
                <p className="text-[10px] text-[#71645A]">
                  2 Bed • 2 Bath • 1,420 sq ft • Courtyard View
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#B96545]/15 text-[#873F30] font-semibold">
              Under Offer
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#B96545]" />
          Book Private Tour with Architect
        </span>
        <span className="font-semibold text-[#302B27]">CAD Plans Included</span>
      </div>
    </div>
  );
}

/**
 * 04 — SaaS Management Platform Visual
 */
export function SaasPlatformVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            strata.cloud/console/analytics
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#873F30]/10 text-[#873F30] font-semibold text-[10px]">
          1,420 Tenants
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">MRR</span>
            <span className="text-base font-serif font-bold text-[#873F30]">$84,200</span>
            <span className="text-[9px] text-[#B96545] font-medium block">+18.4%</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">Active Seats</span>
            <span className="text-base font-serif font-bold text-[#302B27]">4,890</span>
            <span className="text-[9px] text-[#71645A] block">99.98% Uptime</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">Database</span>
            <span className="text-base font-serif font-bold text-[#302B27]">RLS Isolated</span>
            <span className="text-[9px] text-[#B96545] block">PostgreSQL</span>
          </div>
        </div>

        {/* Tenant Activity Row */}
        <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#302B27]/8 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-xs text-[#302B27]">
                Organization: Northstar Enterprises
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              Enterprise Plan
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#71645A]">
            <span>120 Seats • Role: Global Admin</span>
            <span className="font-semibold text-[#302B27]">Stripe Tier Synced</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-[#B96545]" />
          Automated Stripe Webhook Billing
        </span>
        <span className="font-semibold text-[#302B27]">Zero-Trust Auth</span>
      </div>
    </div>
  );
}

/**
 * 05 — Corporate Business Website Visual
 */
export function CorporateWebsiteVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            vanguard.advisory/practice
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#E8DCCB] text-[#302B27] font-semibold text-[10px]">
          Confidential Vault
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div className="pb-2 border-b border-[#302B27]/8">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A]">
            STRATEGIC ADVISORY
          </span>
          <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#302B27]">
            Vanguard Capital Partners
          </h4>
          <p className="text-xs text-[#71645A] mt-1 leading-relaxed">
            Advising market leaders across corporate acquisitions and recapitalizations.
          </p>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-xs text-[#302B27]">
                Q3 European M&amp;A Market Outlook.pdf
              </span>
            </div>
            <span className="text-[10px] font-mono bg-[#E8DCCB] text-[#302B27] px-2 py-0.5 rounded">
              Download
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#873F30]" />
              <span className="font-semibold text-xs text-[#302B27]">
                Encrypted Client Intake &amp; NDA Vault
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              AES-256
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#B96545]" />
          Global Advisory Network
        </span>
        <span className="font-semibold text-[#302B27]">Sub-Second Speed</span>
      </div>
    </div>
  );
}

/**
 * 06 — POS & Inventory Application Visual
 */
export function PosApplicationVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            pos.local/register
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/15 text-[#873F30] font-semibold text-[10px]">
          Touch Mode: Active
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">Today&apos;s Gross</span>
            <span className="text-sm sm:text-base font-serif font-bold text-[#873F30]">$6,480</span>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">Tickets Closed</span>
            <span className="text-sm sm:text-base font-serif font-bold text-[#302B27]">142</span>
          </div>
          <div className="p-2 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6">
            <span className="text-[10px] text-[#71645A] block uppercase font-mono">KDS Status</span>
            <span className="text-sm sm:text-base font-serif font-bold text-[#302B27]">Sync OK</span>
          </div>
        </div>

        {/* Rapid Touch Items */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8">
            <span className="font-semibold text-xs block text-[#302B27]">Table 04</span>
            <span className="text-[10px] text-[#71645A] block">$84.50</span>
            <span className="text-[9px] text-[#873F30] font-mono">Mains Prepping</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8">
            <span className="font-semibold text-xs block text-[#302B27]">Table 08</span>
            <span className="text-[10px] text-[#71645A] block">$112.00</span>
            <span className="text-[9px] text-[#B96545] font-mono">Bill Requested</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8">
            <span className="font-semibold text-xs block text-[#302B27]">Bar 02</span>
            <span className="text-[10px] text-[#71645A] block">$38.00</span>
            <span className="text-[9px] text-[#302B27] font-mono">Paid (Card)</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#B96545]" />
          Recipe-Level Inventory Depletion
        </span>
        <span className="font-semibold text-[#302B27]">Offline Cache Ready</span>
      </div>
    </div>
  );
}

/**
 * 07 — Personal & Creative Portfolio Visual
 */
export function PortfolioWebsiteVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            atelier.form/portfolio
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#E8DCCB] text-[#302B27] font-semibold text-[10px]">
          Editorial Gallery
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div className="pb-2 border-b border-[#302B27]/8">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
            ARCHITECTURAL STUDIO
          </span>
          <h4 className="font-serif text-lg sm:text-xl font-normal italic text-[#302B27]">
            Atelier Form &amp; Space
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6 space-y-1">
            <span className="font-mono text-[10px] text-[#71645A] block">01 / Residential</span>
            <p className="font-serif font-semibold text-xs text-[#302B27]">Villa Solstice, Algarve</p>
            <p className="text-[10px] text-[#873F30]">Minimalist Rammed Earth</p>
          </div>
          <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#302B27]/6 space-y-1">
            <span className="font-mono text-[10px] text-[#71645A] block">02 / Cultural</span>
            <p className="font-serif font-semibold text-xs text-[#302B27]">Nordic Pavilion</p>
            <p className="text-[10px] text-[#B96545]">Timber &amp; Glass Canopy</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#B96545]" />
          Kinetic Motion &amp; Smooth Drag
        </span>
        <span className="font-semibold text-[#302B27]">60 FPS Experience</span>
      </div>
    </div>
  );
}

/**
 * 08 — Booking & Appointment Platform Visual
 */
export function BookingPlatformVisual() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#302B27]/10 shadow-[0_12px_32px_-8px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            solace.wellness/book
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/15 text-[#873F30] font-semibold text-[10px]">
          No-Show Rate: &lt; 2%
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A]">
              PRACTITIONER SCHEDULE
            </span>
            <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#302B27]">
              Solace Wellness Studio
            </h4>
          </div>
          <span className="text-xs font-mono bg-[#E8DCCB] text-[#302B27] px-2.5 py-1 rounded-full">
            Available Slots: 8
          </span>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#B96545]" />
              <div>
                <p className="font-semibold text-xs text-[#302B27]">Acupuncture &amp; Sound Therapy</p>
                <p className="text-[10px] text-[#71645A]">60 min • Practitioner: Elena Rostova</p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-[#B96545] text-[#FFFFFF] px-2.5 py-1 rounded font-semibold">
              Select 14:00
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#71645A]" />
              <div>
                <p className="font-semibold text-xs text-[#302B27]">Deep Tissue Consultation</p>
                <p className="text-[10px] text-[#71645A]">45 min • Practitioner: Marcus Vance</p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-[#E8DCCB] text-[#302B27] px-2.5 py-1 rounded font-semibold">
              Select 15:30
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#B96545]" />
          Automated WhatsApp Reminders
        </span>
        <span className="font-semibold text-[#302B27]">Deposit Captured</span>
      </div>
    </div>
  );
}

/**
 * ProjectMockupDispatcher
 * Renders the corresponding project mockup from mockupKey
 */
export function ProjectMockupDispatcher({
  mockupKey,
}: {
  mockupKey: string;
}) {
  switch (mockupKey) {
    case "stayora-laptop":
      return <StayoraLaptopFrame />;
    case "mypos-tablet":
      return <MyPosTabletFrame />;
    case "crewtaskflow-board":
      return <CrewTaskFlowBoardFrame />;
    case "squadora-analytics":
      return <SquadoraAnalyticsFrame />;
    case "restaurant-pos-counter":
      return <RestaurantPosCounterFrame />;
    case "business-directory":
      return <BusinessDirectoryFrame />;
    case "wedding-venue":
      return <WeddingVenueFrame />;
    case "restaurant-website":
      return <RestaurantWebsiteVisual />;
    case "ecommerce-store":
      return <EcommerceStoreVisual />;
    case "property-website":
      return <PropertyWebsiteVisual />;
    case "saas-platform":
      return <SaasPlatformVisual />;
    case "corporate-website":
      return <CorporateWebsiteVisual />;
    case "pos-application":
      return <PosApplicationVisual />;
    case "portfolio-website":
      return <PortfolioWebsiteVisual />;
    case "booking-platform":
      return <BookingPlatformVisual />;
    default:
      return <RestaurantWebsiteVisual />;
  }
}
