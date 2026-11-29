"use client";

import React from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Package,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Zap,
} from "lucide-react";

/**
 * 01 - Restaurant & Hospitality Mockup
 * Shows live table orders, kitchen ticket status, and fast POS actions.
 */
export function RestaurantIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Browser Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            pos.hospitality/tables
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#B96545] font-semibold text-[10px] uppercase tracking-wider">
            Dining Room: Live
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        {/* Top metrics */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Active Tables</span>
            <span className="text-base font-serif font-bold text-[#302B27]">18 / 22</span>
            <span className="text-[9px] text-[#B96545] font-medium block">82% Seated</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Open Tickets</span>
            <span className="text-base font-serif font-bold text-[#302B27]">12 orders</span>
            <span className="text-[9px] text-[#71645A] block">Avg Prep: 8 min</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Today&apos;s Revenue</span>
            <span className="text-base font-serif font-bold text-[#873F30]">$4,820</span>
            <span className="text-[9px] text-[#B96545] block">Direct Orders</span>
          </div>
        </div>

        {/* Live Table / Order Rows */}
        <div className="space-y-2">
          <div className="text-[10px] font-semibold tracking-wider uppercase text-[#71645A] flex justify-between">
            <span>Floor Status</span>
            <span>KDS Sync: Active</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#B96545]/10 text-[#B96545] flex items-center justify-center font-bold">
                T-04
              </div>
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Terrace Table 4 (4 Guests)</p>
                <p className="text-[10px] text-[#71645A]">3 Courses • Ticket #1042</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#E8DCCB] text-[#302B27] font-medium">
              Kitchen Prepping
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E8DCCB] text-[#302B27] flex items-center justify-center font-bold">
                T-09
              </div>
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Private Booth 9 (2 Guests)</p>
                <p className="text-[10px] text-[#71645A]">Direct Web Reservation • Confirmed</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#B96545]/15 text-[#873F30] font-medium">
              Ready for Billing
            </span>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#B96545]" />
          Instant POS & Online Sync
        </span>
        <span className="font-semibold text-[#302B27]">Zero Commission</span>
      </div>
    </div>
  );
}

/**
 * 02 - Real Estate & Property Mockup
 * Shows property unit ledger, lease expiries, and maintenance dispatch.
 */
export function RealEstateIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            realty.core/occupancy
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#873F30]/10 text-[#873F30] font-semibold text-[10px] uppercase">
          148 Units Managed
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Occupancy</span>
            <span className="text-base font-serif font-bold text-[#302B27]">96.4%</span>
            <span className="text-[9px] text-[#B96545] font-medium block">142 Active</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Collected Rent</span>
            <span className="text-base font-serif font-bold text-[#873F30]">$186,400</span>
            <span className="text-[9px] text-[#71645A] block">Auto-reconciled</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Repairs Queue</span>
            <span className="text-base font-serif font-bold text-[#302B27]">3 Open</span>
            <span className="text-[9px] text-[#B96545] block">&lt; 24h SLA</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#B96545]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Aura Residences • Suite 402</p>
                <p className="text-[10px] text-[#71645A]">Tenant: S. Laurent • Lease to Nov 2027</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              Paid On Time
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-[#71645A]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">The Pavilions • Villa 12</p>
                <p className="text-[10px] text-[#71645A]">Maintenance: HVAC Filter Replacement</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#302B27] bg-[#E8DCCB] px-2 py-0.5 rounded">
              Dispatched
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#B96545]" />
          Automated Tenant Portal
        </span>
        <span className="font-semibold text-[#302B27]">Digital Invoicing</span>
      </div>
    </div>
  );
}

/**
 * 03 - Retail & E-commerce Mockup
 * Shows catalog inventory synchronization, order dispatch pipeline, and cart conversion.
 */
export function EcommerceIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            store.commerce/checkout
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-semibold text-[10px]">
          Live Cart Conversion: +31%
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Stock Sync</span>
            <span className="text-base font-serif font-bold text-[#302B27]">3,420 SKUs</span>
            <span className="text-[9px] text-[#B96545] font-medium block">Real-time ledger</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">P99 Latency</span>
            <span className="text-base font-serif font-bold text-[#873F30]">18 ms</span>
            <span className="text-[9px] text-[#71645A] block">Edge cached</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Daily Orders</span>
            <span className="text-base font-serif font-bold text-[#302B27]">482</span>
            <span className="text-[9px] text-[#B96545] block">Auto-routed</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 space-y-2">
          <div className="flex items-center justify-between border-b border-[#221E1B]/6 pb-2">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-[#302B27] text-xs">Order #9814 — Ceramic Vases (Set of 2)</span>
            </div>
            <span className="text-[10px] font-mono text-[#71645A]">$145.00</span>
          </div>
          <div className="flex items-center justify-between text-[11px] pt-0.5">
            <span className="text-[#71645A] flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#873F30]" />
              Payment Verified via Stripe
            </span>
            <span className="px-2 py-0.5 rounded bg-[#E8DCCB] text-[#302B27] text-[10px] font-medium">
              Fulfillment Triggered
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-[#B96545]" />
          Instant Barcode & Web Sync
        </span>
        <span className="font-semibold text-[#302B27]">Multi-Currency Ready</span>
      </div>
    </div>
  );
}

/**
 * 04 - Professional Services Mockup
 * Shows executive advisory client onboarding, retainer tracking, and document vaults.
 */
export function ProfessionalServicesMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            advisory.portal/client-hub
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#E8DCCB] text-[#302B27] font-semibold text-[10px]">
          Enterprise Vault Active
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Active Retainers</span>
            <span className="text-base font-serif font-bold text-[#302B27]">14 Clients</span>
            <span className="text-[9px] text-[#B96545] font-medium block">100% Billing SLA</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Booked Sessions</span>
            <span className="text-base font-serif font-bold text-[#873F30]">38 Hours</span>
            <span className="text-[9px] text-[#71645A] block">This Week</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Vault Security</span>
            <span className="text-base font-serif font-bold text-[#302B27]">AES-256</span>
            <span className="text-[9px] text-[#B96545] block">Encrypted</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#B96545]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Strategic Restructure Blueprint.pdf</p>
                <p className="text-[10px] text-[#71645A]">Signed via DocuSign • Client: Meridian Capital</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              Verified
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#71645A]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Q3 Financial Advisory Consultation</p>
                <p className="text-[10px] text-[#71645A]">Thursday 14:00 GMT • Integrated Zoom Link</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#302B27] bg-[#E8DCCB] px-2 py-0.5 rounded">
              Confirmed
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#B96545]" />
          Self-Service Onboarding & Invoicing
        </span>
        <span className="font-semibold text-[#302B27]">Direct Scheduling</span>
      </div>
    </div>
  );
}

/**
 * 05 - Education & Training Mockup
 * Shows course progression, module completion gauge, and digital certificates.
 */
export function EducationIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            academy.learning/student-hub
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-semibold text-[10px]">
          1,820 Active Enrollees
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Curriculum Completion</span>
            <span className="text-base font-serif font-bold text-[#302B27]">78.4%</span>
            <span className="text-[9px] text-[#B96545] font-medium block">Cohort Avg</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Certificates Issued</span>
            <span className="text-base font-serif font-bold text-[#873F30]">642</span>
            <span className="text-[9px] text-[#71645A] block">Cryptographic QR</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Interactive Quizzes</span>
            <span className="text-base font-serif font-bold text-[#302B27]">94%</span>
            <span className="text-[9px] text-[#B96545] block">First-Pass Rate</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-[#302B27] text-xs">Module 04: Advanced System Architecture</span>
            </div>
            <span className="text-[10px] text-[#873F30] font-semibold">8/10 Completed</span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-2 rounded-full bg-[#E8DCCB] overflow-hidden">
            <div className="h-full bg-[#B96545] rounded-full" style={{ width: "80%" }} />
          </div>
          <p className="text-[10px] text-[#71645A]">Next live mentor evaluation scheduled for Friday 10:00 AM</p>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#B96545]" />
          Automated Progress & Badges
        </span>
        <span className="font-semibold text-[#302B27]">Role-Based Portals</span>
      </div>
    </div>
  );
}

/**
 * 06 - Healthcare & Wellness Mockup
 * Shows clinic scheduling slots, WhatsApp appointment reminders, and practitioner shifts.
 */
export function HealthcareIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            clinic.booking/appointments
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#B96545]/10 text-[#873F30] font-semibold text-[10px]">
          No-Show Rate: &lt; 2.1%
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Today&apos;s Visits</span>
            <span className="text-base font-serif font-bold text-[#302B27]">24 Patients</span>
            <span className="text-[9px] text-[#B96545] font-medium block">All Slots Filled</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Reminders Sent</span>
            <span className="text-base font-serif font-bold text-[#873F30]">100%</span>
            <span className="text-[9px] text-[#71645A] block">Automated WhatsApp</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Intake Completed</span>
            <span className="text-base font-serif font-bold text-[#302B27]">92%</span>
            <span className="text-[9px] text-[#B96545] block">Pre-Visit Digital</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Stethoscope className="w-4 h-4 text-[#B96545]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Dr. Maya Sen • General Wellness</p>
                <p className="text-[10px] text-[#71645A]">Slot: 10:30 AM • Patient: Sarah Jenkins</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              Confirmed Check-in
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#71645A]" />
              <div>
                <p className="font-semibold text-[#302B27] text-xs">Physiotherapy Suite • Room 2B</p>
                <p className="text-[10px] text-[#71645A]">Slot: 11:15 AM • Intake Form Signed</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#302B27] bg-[#E8DCCB] px-2 py-0.5 rounded">
              Pre-Screened
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#B96545]" />
          Instant WhatsApp Booking Confirmations
        </span>
        <span className="font-semibold text-[#302B27]">Zero Front-Desk Chaos</span>
      </div>
    </div>
  );
}

/**
 * 07 - Logistics & Distribution Mockup
 * Shows fleet dispatch telemetry, barcode scanning logs, and inter-warehouse balance.
 */
export function LogisticsIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            freight.telemetry/dispatch
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#E8DCCB] text-[#302B27] font-semibold text-[10px]">
          Hub North & Hub Central Active
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Dispatched Today</span>
            <span className="text-base font-serif font-bold text-[#302B27]">1,420 pkgs</span>
            <span className="text-[9px] text-[#B96545] font-medium block">99.4% On Schedule</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Active Fleets</span>
            <span className="text-base font-serif font-bold text-[#873F30]">18 Vehicles</span>
            <span className="text-[9px] text-[#71645A] block">Live GPS Telemetry</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Barcode Scans</span>
            <span className="text-base font-serif font-bold text-[#302B27]">12,890</span>
            <span className="text-[9px] text-[#B96545] block">Zero Mismatch</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-[#302B27] text-xs">Route #42B • Dep. 08:30 AM</span>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-[#B96545]/15 text-[#873F30] font-semibold">
              In Transit
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#71645A]">
            <span>Destination: Metro Central Depot</span>
            <span className="font-mono text-[#302B27]">ETA: 14:15 (On Time)</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Package className="w-3.5 h-3.5 text-[#B96545]" />
          Automated Waybills & Manifests
        </span>
        <span className="font-semibold text-[#302B27]">Barcode Scanning</span>
      </div>
    </div>
  );
}

/**
 * 08 - Startups & SaaS Mockup
 * Shows multi-tenant isolation, tenant switching, and Stripe MRR metrics.
 */
export function SaasIndustryMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/10 shadow-[0_12px_32px_-8px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B96545]/40" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D5A98C]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
          <span className="ml-2 font-mono text-[#71645A] hidden sm:inline">
            cloud.multitenant/console
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#873F30]/10 text-[#873F30] font-semibold text-[10px]">
          1,240 Active Workspaces
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Monthly Recurring</span>
            <span className="text-base font-serif font-bold text-[#873F30]">$84,200</span>
            <span className="text-[9px] text-[#B96545] font-medium block">+18% MoM</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">Database Isolation</span>
            <span className="text-base font-serif font-bold text-[#302B27]">RLS Enabled</span>
            <span className="text-[9px] text-[#71645A] block">PostgreSQL</span>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <span className="text-[10px] text-[#71645A] block">API Throughput</span>
            <span className="text-base font-serif font-bold text-[#302B27]">4.8M req</span>
            <span className="text-[9px] text-[#B96545] block">99.98% Uptime</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#221E1B]/8 space-y-2">
          <div className="flex items-center justify-between border-b border-[#221E1B]/6 pb-2">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-[#B96545]" />
              <span className="font-semibold text-[#302B27] text-xs">Tenant: Acme Enterprises (Enterprise Tier)</span>
            </div>
            <span className="text-[10px] font-mono text-[#873F30] bg-[#B96545]/10 px-2 py-0.5 rounded">
              Active Tier
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#71645A]">
            <span>Subscription: 250 Seats • Billed Annually</span>
            <span className="font-semibold text-[#302B27]">Stripe Webhook Sync</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] text-[#71645A]">
        <span className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-[#B96545]" />
          Turnkey Role-Based Access Control
        </span>
        <span className="font-semibold text-[#302B27]">High-Scale Architecture</span>
      </div>
    </div>
  );
}

/**
 * IndustryMockupRenderer
 * Dynamically renders the appropriate mockup given the industry mockupType string.
 */
export function IndustryMockupRenderer({
  mockupType,
}: {
  mockupType: string;
}) {
  switch (mockupType) {
    case "restaurant":
      return <RestaurantIndustryMockup />;
    case "realestate":
      return <RealEstateIndustryMockup />;
    case "ecommerce":
      return <EcommerceIndustryMockup />;
    case "professional":
      return <ProfessionalServicesMockup />;
    case "education":
      return <EducationIndustryMockup />;
    case "healthcare":
      return <HealthcareIndustryMockup />;
    case "logistics":
      return <LogisticsIndustryMockup />;
    case "saas":
      return <SaasIndustryMockup />;
    default:
      return <SaasIndustryMockup />;
  }
}
