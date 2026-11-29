"use client";

import React from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Key,
  Layers,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";

interface ProjectVisualProps {
  mockupType: "property-mgmt" | "restaurant-pos" | "studio-saas" | "business-app";
  title?: string;
}

export function ProjectVisual({ mockupType }: ProjectVisualProps) {
  if (mockupType === "property-mgmt") {
    // BOOKITSTAYS - Property Management Interface Mockup
    return (
      <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#302B27]/12 shadow-[0_15px_35px_-10px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27]">
        {/* Browser Chrome Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/10 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20" />
            <span className="ml-2 font-mono text-[#71645A] font-medium">
              bookitstays.app/properties/overview
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#D5A98C]/25 text-[#873F30] font-mono text-[10px] font-semibold">
            PORTFOLIO LIVE
          </span>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-5 space-y-4">
          {/* Top Stats Strip */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6">
              <div className="flex items-center gap-1.5 text-[10px] text-[#71645A]">
                <Building2 className="w-3.5 h-3.5 text-[#B96545]" />
                <span>Occupancy</span>
              </div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#302B27] mt-0.5">
                96.4%
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6">
              <div className="flex items-center gap-1.5 text-[10px] text-[#71645A]">
                <Key className="w-3.5 h-3.5 text-[#B96545]" />
                <span>Active Leases</span>
              </div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#302B27] mt-0.5">
                48 Units
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6">
              <div className="flex items-center gap-1.5 text-[10px] text-[#71645A]">
                <Wrench className="w-3.5 h-3.5 text-[#B96545]" />
                <span>Maintenance</span>
              </div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#B96545] mt-0.5">
                2 Open
              </div>
            </div>
          </div>

          {/* Units Ledger Table */}
          <div className="rounded-lg border border-[#302B27]/8 overflow-hidden bg-white">
            <div className="px-3 py-2 bg-[#F5F0E8]/70 border-b border-[#302B27]/8 text-[10px] font-semibold tracking-wider uppercase text-[#71645A] flex items-center justify-between">
              <span>Resident &amp; Lease Ledger</span>
              <span className="font-mono">Prisma ORM • PostgreSQL</span>
            </div>
            <div className="divide-y divide-[#302B27]/6 text-[11px]">
              <div className="px-3 py-2 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-[#302B27]">Unit 402</span>
                  <span className="text-[#71645A] ml-2">The Grandview Lofts</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#302B27]/80">$2,650/mo</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#D5A98C]/25 text-[#873F30] text-[10px] font-medium">
                    Paid
                  </span>
                </div>
              </div>
              <div className="px-3 py-2 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-[#302B27]">Unit 215</span>
                  <span className="text-[#71645A] ml-2">Bayside Waterfront</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#302B27]/80">$3,200/mo</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#D5A98C]/25 text-[#873F30] text-[10px] font-medium">
                    Paid
                  </span>
                </div>
              </div>
              <div className="px-3 py-2 flex items-center justify-between bg-[#F5F0E8]/40">
                <div>
                  <span className="font-semibold text-[#302B27]">Unit 108</span>
                  <span className="text-[#71645A] ml-2">Highland Park Court</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#302B27]/80">$1,950/mo</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#E8DCCB] text-[#302B27]/80 text-[10px] font-medium">
                    Lease Renewing
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Maintenance Flow Pill */}
          <div className="p-2.5 rounded-lg bg-[#E8DCCB]/50 border border-[#302B27]/8 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B96545]" />
              <span className="font-medium text-[#302B27]">
                Work Order #82: HVAC Filter &amp; Checkup
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#B96545] font-semibold">
              Dispatched
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === "restaurant-pos") {
    // Restaurant point-of-sale interface mockup
    return (
      <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#302B27]/12 shadow-[0_15px_35px_-10px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#873F30] text-[#FFFFFF] text-[11px]">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#D5A98C]" />
            <span className="font-serif font-medium tracking-wide">
              Storefront POS • Floor View
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="px-1.5 py-0.5 rounded bg-white/10">GrabFood Sync: Active</span>
            <span className="px-1.5 py-0.5 rounded bg-[#D5A98C] text-[#873F30] font-semibold">
              Xero Ready
            </span>
          </div>
        </div>

        {/* POS Workstation Grid */}
        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Active Order Summary (7 cols) */}
          <div className="sm:col-span-7 space-y-2.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#302B27]/8">
              <span className="font-semibold text-[#302B27]">
                Table 07 • Dine-In (Cover: 3)
              </span>
              <span className="font-mono text-[10px] text-[#71645A]">Order #104</span>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between py-1 border-b border-[#302B27]/4">
                <span>2x Truffle Tagliatelle</span>
                <span className="font-mono">$56.00</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#302B27]/4">
                <span>1x Pan-Seared King Salmon</span>
                <span className="font-mono">$34.00</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#302B27]/4">
                <span>2x Artisan Hibiscus Soda</span>
                <span className="font-mono">$14.00</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#302B27]/10 space-y-1 text-[11px]">
              <div className="flex justify-between text-[#71645A]">
                <span>Subtotal</span>
                <span className="font-mono">$104.00</span>
              </div>
              <div className="flex justify-between font-semibold text-[#B96545] text-sm">
                <span>Total Due</span>
                <span className="font-mono">$112.32</span>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <div className="flex-1 py-1.5 px-2 bg-[#B96545] text-[#FFFFFF] text-center rounded font-medium text-[11px]">
                Send to Kitchen
              </div>
              <div className="py-1.5 px-3 bg-[#E8DCCB] text-[#302B27] rounded font-medium text-[11px]">
                Split Bill
              </div>
            </div>
          </div>

          {/* Live Kitchen & Delivery Feeds (5 cols) */}
          <div className="sm:col-span-5 space-y-2.5 sm:border-l sm:border-[#302B27]/8 sm:pl-3.5">
            <div className="text-[10px] font-semibold tracking-wider uppercase text-[#71645A]">
              Live Channels
            </div>

            {/* GrabFood Order Notification Card */}
            <div className="p-2.5 rounded-lg bg-[#D5A98C]/20 border border-[#B96545]/25 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-[#873F30] flex items-center gap-1">
                  <Truck className="w-3 h-3" />
                  GrabFood #GF-884
                </span>
                <span className="font-mono text-[#71645A]">4m ago</span>
              </div>
              <div className="text-[10px] text-[#71645A]">
                2 Items • Driver Assigned
              </div>
            </div>

            {/* Inventory Depletion Alert */}
            <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/8 space-y-1">
              <div className="text-[10px] font-medium text-[#302B27] flex items-center justify-between">
                <span>Inventory Alert</span>
                <span className="text-[9px] font-mono text-amber-700 bg-amber-50 px-1 rounded">
                  Low Stock
                </span>
              </div>
              <div className="text-[10px] text-[#71645A]">
                King Salmon (5 portions remaining)
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mockupType === "studio-saas") {
    // STRATEGYBUGS - Studio Management Interface Mockup
    return (
      <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#302B27]/12 shadow-[0_15px_35px_-10px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27]">
        {/* Top Workspace Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/10 text-[11px]">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#B96545]" />
            <span className="font-serif font-medium text-[#302B27]">
              Workforce &amp; Studio Scheduler
            </span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#B96545] text-[#FFFFFF] font-mono text-[10px]">
            XERO SYNCED
          </span>
        </div>

        {/* Schedule & Timesheets Grid */}
        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Day Schedule Timeline */}
          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#71645A] flex justify-between">
              <span>Today&apos;s Production Suites</span>
              <span className="font-mono">Thursday, Studio Mesh</span>
            </div>

            <div className="space-y-1.5">
              <div className="p-2.5 rounded-lg bg-[#F5F0E8] border-l-4 border-l-[#B96545] border border-[#302B27]/6 flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#302B27]">
                    Studio A — Dolby Atmos Mix Session
                  </div>
                  <div className="text-[10px] text-[#71645A] flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#B96545]" />
                    <span>09:00 - 13:30 • Lead Engineer: Alex V.</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D5A98C]/25 text-[#873F30] font-semibold">
                  In Progress
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-[#F5F0E8] border-l-4 border-l-[#D5A98C] border border-[#302B27]/6 flex items-center justify-between">
                <div>
                  <div className="font-medium text-[#302B27]">
                    Studio B — Voiceover &amp; ADR Recording
                  </div>
                  <div className="text-[10px] text-[#71645A] flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-[#D5A98C]" />
                    <span>14:00 - 18:00 • Client: Horizon Digital</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#E8DCCB] text-[#302B27]/80">
                  Confirmed
                </span>
              </div>
            </div>
          </div>

          {/* Payroll & Operational Summary Bar */}
          <div className="pt-2 border-t border-[#302B27]/8 grid grid-cols-2 gap-3 text-[11px]">
            <div className="p-2.5 rounded-lg bg-[#E8DCCB]/40 border border-[#302B27]/6">
              <div className="text-[10px] text-[#71645A] font-semibold uppercase">
                Pay Period Billable
              </div>
              <div className="text-sm font-serif font-medium text-[#302B27] mt-0.5">
                146.5 Hours Logged
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-[#E8DCCB]/40 border border-[#302B27]/6">
              <div className="text-[10px] text-[#71645A] font-semibold uppercase">
                Xero Payroll Batch
              </div>
              <div className="text-sm font-serif font-medium text-[#B96545] mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Validated &amp; Ready
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // QUICKIT - Business Application & Operations Mockup
  return (
    <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#302B27]/12 shadow-[0_15px_35px_-10px_rgba(48,43,39,0.08)] overflow-hidden text-xs text-[#302B27]">
      {/* Workspace Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/10 text-[11px]">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#B96545]" />
          <span className="font-serif font-medium text-[#302B27]">
            Business Task &amp; Operations Pipeline
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#D5A98C]/25 text-[#873F30] font-mono text-[10px]">
          REST API CONNECTED
        </span>
      </div>

      {/* Workflow Board */}
      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-3 gap-2.5">
          {/* Column 1: Ingestion */}
          <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6 space-y-2">
            <div className="text-[10px] font-semibold uppercase text-[#71645A] flex justify-between">
              <span>Ingested</span>
              <span className="font-mono">3</span>
            </div>
            <div className="p-2 rounded bg-white border border-[#302B27]/8 text-[11px] shadow-xs">
              <div className="font-medium text-[#302B27]">Vendor Invoicing</div>
              <div className="text-[9px] text-[#71645A] mt-0.5">Automated parsing</div>
            </div>
            <div className="p-2 rounded bg-white border border-[#302B27]/8 text-[11px] shadow-xs">
              <div className="font-medium text-[#302B27]">Client Onboarding</div>
              <div className="text-[9px] text-[#71645A] mt-0.5">Form submitted</div>
            </div>
          </div>

          {/* Column 2: In Review */}
          <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6 space-y-2">
            <div className="text-[10px] font-semibold uppercase text-[#71645A] flex justify-between">
              <span>In Review</span>
              <span className="font-mono">2</span>
            </div>
            <div className="p-2 rounded bg-white border border-[#302B27]/8 text-[11px] shadow-xs">
              <div className="font-medium text-[#302B27]">Contract Approvals</div>
              <div className="text-[9px] text-[#B96545] font-medium mt-0.5">Legal review</div>
            </div>
          </div>

          {/* Column 3: Fulfilled */}
          <div className="p-2.5 rounded-lg bg-[#F5F0E8] border border-[#302B27]/6 space-y-2">
            <div className="text-[10px] font-semibold uppercase text-[#71645A] flex justify-between">
              <span>Fulfilled</span>
              <span className="font-mono">12</span>
            </div>
            <div className="p-2 rounded bg-[#D5A98C]/20 border border-[#B96545]/25 text-[11px]">
              <div className="font-medium text-[#873F30] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Dispatched
              </div>
              <div className="text-[9px] text-[#873F30]/75 mt-0.5">Zero errors</div>
            </div>
          </div>
        </div>

        {/* Integration Footer */}
        <div className="pt-2 border-t border-[#302B27]/8 flex items-center justify-between text-[11px] text-[#71645A]">
          <span>Responsive Web Application Architecture</span>
          <span className="font-mono text-[#B96545]">React • TypeScript • Tailwind</span>
        </div>
      </div>
    </div>
  );
}
