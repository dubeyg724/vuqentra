"use client";

import React from "react";
import Image from "next/image";
import {
  Building2,
  Calendar,
  CreditCard,
  Search,
  Users,
} from "lucide-react";

/**
 * 1. Hero Mockup: Large Laptop + Overlapping Mobile Device
 * Exactly matching the primary showcase in the reference image (media_1794928878237_e59d8e51.jpg)
 */
export function HeroPropertyMockup() {
  return (
    <div className="relative w-full h-[360px] sm:h-[440px] md:h-[480px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#EFE8DE] via-[#E4D8C8] to-[#D5C4B0] select-none p-4 sm:p-6 flex items-end justify-center">
      {/* Ambient Sunlit Shadow & Olive Branch Texture */}
      <div
        className="pointer-events-none absolute -top-10 -left-10 w-48 h-48 opacity-25 filter blur-[1px] rotate-[-15deg] z-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#4A443B]">
          <path d="M10 80 Q 40 40 80 10 Q 60 50 20 85 Z" />
          <path d="M30 50 Q 20 30 10 35 Q 25 45 30 50 Z" />
          <path d="M45 40 Q 40 18 30 22 Q 40 32 45 40 Z" />
          <path d="M60 28 Q 65 10 52 12 Q 58 22 60 28 Z" />
          <path d="M75 18 Q 85 5 72 8 Q 74 15 75 18 Z" />
        </svg>
      </div>

      {/* Stone Plinth / Pedestal at Bottom */}
      <div className="absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-[#B8A692] via-[#C9B9A6] to-[#D9CBBA] border-t border-[#FFFFFF]/30 shadow-inner z-0" />

      {/* Laptop & Mobile Device Composition */}
      <div className="relative z-10 w-full max-w-[620px] flex items-end justify-center mb-2">
        {/* The Laptop */}
        <div className="relative w-[85%] sm:w-[82%] shadow-[0_30px_60px_-15px_rgba(34,30,27,0.35)] rounded-t-xl bg-[#221E1B] p-2 sm:p-2.5 pb-0">
          {/* Laptop Screen Bezel */}
          <div className="relative w-full aspect-[16/10] bg-[#FFFFFF] rounded-t-lg overflow-hidden border border-[#221E1B]/30 flex flex-col text-[10px] text-[#221E1B]">
            {/* Display Window Header Bar */}
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#FAF6F0] border-b border-[#221E1B]/8">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#C46849]/60" />
                <span className="w-2 h-2 rounded-full bg-[#EBE3D7]" />
                <span className="w-2 h-2 rounded-full bg-[#EBE3D7]" />
                <span className="ml-1 font-serif text-[11px] font-medium text-[#221E1B]">
                  Dashboard
                </span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#221E1B]/8 text-[9px] text-[#736B63]">
                <Search className="w-2.5 h-2.5 text-[#C46849]" />
                <span>Search properties...</span>
              </div>
            </div>

            {/* Display Body: Sidebar + Main Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Terracotta Mini Sidebar */}
              <div className="w-16 sm:w-20 bg-[#C46849] text-white p-2 flex flex-col justify-between text-[9px]">
                <div className="space-y-1.5 font-medium">
                  <div className="font-serif text-[11px] tracking-wide pb-1 border-b border-white/20">
                    Properties
                  </div>
                  <div className="p-1 rounded bg-white/20 text-white flex items-center gap-1">
                    <Building2 className="w-2.5 h-2.5" />
                    <span className="hidden sm:inline">Overview</span>
                  </div>
                  <div className="p-1 rounded text-white/80 hover:bg-white/10 flex items-center gap-1">
                    <Users className="w-2.5 h-2.5" />
                    <span className="hidden sm:inline">Residents</span>
                  </div>
                  <div className="p-1 rounded text-white/80 hover:bg-white/10 flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    <span className="hidden sm:inline">Bookings</span>
                  </div>
                  <div className="p-1 rounded text-white/80 hover:bg-white/10 flex items-center gap-1">
                    <CreditCard className="w-2.5 h-2.5" />
                    <span className="hidden sm:inline">Payments</span>
                  </div>
                </div>
                <div className="text-[8px] text-white/60 font-mono">v4.2 PRO</div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 bg-[#FAF6F0] p-2.5 sm:p-3 space-y-2 overflow-hidden">
                {/* 4 Metric Cards */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/8 shadow-xs">
                    <div className="text-[8px] text-[#736B63]">Total Units</div>
                    <div className="font-serif text-xs sm:text-sm font-medium text-[#221E1B]">
                      24
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/8 shadow-xs">
                    <div className="text-[8px] text-[#736B63]">Occupancy</div>
                    <div className="font-serif text-xs sm:text-sm font-medium text-[#C46849]">
                      92%
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/8 shadow-xs">
                    <div className="text-[8px] text-[#736B63]">Bookings</div>
                    <div className="font-serif text-xs sm:text-sm font-medium text-[#221E1B]">
                      38
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/8 shadow-xs">
                    <div className="text-[8px] text-[#736B63]">Active Leases</div>
                    <div className="font-serif text-xs sm:text-sm font-medium text-[#221E1B]">
                      38
                    </div>
                  </div>
                </div>

                {/* Rental Revenue Bar Chart + Circular Gauge */}
                <div className="grid grid-cols-12 gap-2">
                  {/* Bar Chart (8 cols) */}
                  <div className="col-span-8 p-2 rounded-lg bg-white border border-[#221E1B]/8 space-y-1">
                    <div className="flex justify-between items-center text-[8px] text-[#736B63]">
                      <span className="font-medium text-[#221E1B]">Rental Revenue</span>
                      <span className="font-mono text-[#C46849]">+14.2%</span>
                    </div>
                    {/* Simulated Bars */}
                    <div className="flex items-end gap-1.5 h-12 pt-1">
                      <div className="flex-1 bg-[#EBE3D7] rounded-t h-[35%]" />
                      <div className="flex-1 bg-[#EBE3D7] rounded-t h-[50%]" />
                      <div className="flex-1 bg-[#D5A98C] rounded-t h-[65%]" />
                      <div className="flex-1 bg-[#C46849] rounded-t h-[80%]" />
                      <div className="flex-1 bg-[#B96545] rounded-t h-[95%]" />
                      <div className="flex-1 bg-[#873F30] rounded-t h-[100%]" />
                    </div>
                  </div>

                  {/* Circular Donut Gauge (4 cols) */}
                  <div className="col-span-4 p-2 rounded-lg bg-white border border-[#221E1B]/8 flex flex-col items-center justify-center text-center">
                    <div className="relative w-8 h-8 rounded-full border-4 border-[#C46849] border-t-[#EBE3D7] flex items-center justify-center">
                      <span className="text-[8px] font-bold text-[#221E1B]">92%</span>
                    </div>
                    <span className="text-[7px] text-[#736B63] mt-1 font-mono uppercase">
                      Yield Target
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Base / Keyboard Lip */}
          <div className="w-[106%] -ml-[3%] h-2.5 sm:h-3 bg-gradient-to-b from-[#3A3530] to-[#1F1C19] rounded-b-lg shadow-md flex justify-center items-start">
            <div className="w-12 h-1 bg-[#5A524A] rounded-b-sm" />
          </div>
        </div>

        {/* Overlapping Smartphone Device Mockup (As seen in Reference) */}
        <div className="absolute right-2 sm:right-6 -bottom-3 sm:-bottom-4 w-32 sm:w-40 aspect-[9/18] rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 bg-[#221E1B] shadow-[0_25px_50px_-10px_rgba(34,30,27,0.45)] border border-[#4A443B] z-20">
          <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#FAF6F0] flex flex-col text-[9px] text-[#221E1B]">
            {/* Top Speaker Pill */}
            <div className="flex justify-center pt-1 pb-0.5 bg-[#FAF6F0]">
              <div className="w-6 h-1 rounded-full bg-[#221E1B]/20" />
            </div>

            {/* App Header */}
            <div className="px-2 pt-1 pb-1 flex items-center justify-between border-b border-[#221E1B]/6">
              <span className="font-serif font-semibold text-[10px] text-[#221E1B]">
                My Properties
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
            </div>

            {/* Property Facade Card */}
            <div className="p-1.5 space-y-1.5 flex-1">
              <div className="relative w-full h-16 sm:h-20 rounded-lg overflow-hidden border border-[#221E1B]/8">
                <Image
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80"
                  alt="Sunrise Residency Architecture"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-0.5">
                <div className="font-serif font-medium text-[10px] text-[#221E1B] leading-snug">
                  Sunrise Residency
                </div>
                <div className="text-[8px] text-[#736B63] font-mono">
                  12 Units &bull; 92% Occupied
                </div>
              </div>

              <div className="pt-1">
                <div className="p-1 rounded bg-[#C46849] text-white text-center font-mono text-[8px] font-medium">
                  View Units &rarr;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Card 02 Mockup: POS & Business Operations Touch Terminal
 * Exactly matching bottom Card 02 in the reference image
 */
export function PosDeviceMockup() {
  return (
    <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#2E2824] via-[#3A322C] to-[#25201C] p-3 flex flex-col justify-end items-center select-none shadow-inner">
      {/* Ambient Bokeh Lights */}
      <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D5A98C] via-transparent to-transparent" />

      {/* POS Terminal Screen on Angled Stand */}
      <div className="relative z-10 w-[92%] sm:w-[88%] aspect-[16/10] bg-[#FAF6F0] rounded-lg border-2 border-[#1A1715] shadow-xl overflow-hidden flex flex-col text-[8px]">
        {/* Header Bar */}
        <div className="bg-[#873F30] text-white px-2 py-1 flex items-center justify-between text-[8px]">
          <span className="font-serif font-medium">POS Station &bull; Table 12</span>
          <span className="font-mono bg-white/20 px-1 rounded">Dine-In</span>
        </div>

        {/* Workstation Grid: Order Summary + Product Touch Buttons */}
        <div className="flex-1 p-1.5 grid grid-cols-12 gap-1.5 bg-[#FAF6F0]">
          {/* Left: Product Grid (7 cols) */}
          <div className="col-span-7 grid grid-cols-3 gap-1">
            {["Tagliatelle", "Salmon", "Risotto", "Tonic", "Espresso", "Tart"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded bg-white border border-[#221E1B]/10 p-1 flex flex-col items-center justify-center text-center shadow-2xs"
                >
                  <span className="font-serif text-[7px] text-[#221E1B] truncate w-full">
                    {item}
                  </span>
                  <span className="text-[6px] font-mono text-[#C46849] mt-0.5">$18</span>
                </div>
              )
            )}
          </div>

          {/* Right: Bill Calculation (5 cols) */}
          <div className="col-span-5 bg-white p-1.5 rounded border border-[#221E1B]/8 flex flex-col justify-between">
            <div className="space-y-0.5">
              <div className="flex justify-between text-[7px] text-[#736B63]">
                <span>2x Tagliatelle</span>
                <span className="font-mono">$36</span>
              </div>
              <div className="flex justify-between text-[7px] text-[#736B63]">
                <span>1x Salmon</span>
                <span className="font-mono">$28</span>
              </div>
            </div>

            <div className="pt-1 border-t border-[#221E1B]/8">
              <div className="flex justify-between font-serif font-semibold text-[8px] text-[#221E1B]">
                <span>Total</span>
                <span className="text-[#C46849]">$69.12</span>
              </div>
              <div className="mt-1 py-0.5 rounded bg-[#C46849] text-white text-center font-mono text-[7px] font-medium">
                Tender
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POS Stand Base */}
      <div className="w-16 h-2 bg-[#1A1715] rounded-b-md shadow-md -mt-0.5 z-0" />
    </div>
  );
}

/**
 * 3. Card 03 Mockup: SaaS & Multi-Tenant Platforms Laptop
 * Exactly matching bottom Card 03 in the reference image
 */
export function SaasLaptopMockup() {
  return (
    <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#EAE2D5] via-[#DDD3C2] to-[#CABBA6] p-3 flex flex-col justify-end items-center select-none shadow-inner">
      {/* Laptop Chassis */}
      <div className="relative z-10 w-[90%] sm:w-[86%] aspect-[16/10] bg-[#FFFFFF] rounded-t-lg border-2 border-[#221E1B] shadow-xl overflow-hidden flex text-[8px]">
        {/* Dark Left Sidebar */}
        <div className="w-12 bg-[#221E1B] text-white p-1.5 flex flex-col justify-between text-[7px]">
          <div className="space-y-1">
            <div className="font-serif font-bold text-[#D5A98C]">SaaS</div>
            <div className="p-0.5 rounded bg-white/20 text-[6px]">Tenants</div>
            <div className="p-0.5 rounded text-white/70 text-[6px]">Metrics</div>
            <div className="p-0.5 rounded text-white/70 text-[6px]">Billing</div>
          </div>
          <span className="text-[6px] font-mono text-[#D5A98C]">Active</span>
        </div>

        {/* Dashboard Workspace */}
        <div className="flex-1 bg-[#FAF6F0] p-1.5 space-y-1.5">
          {/* Top Metric Strip */}
          <div className="grid grid-cols-4 gap-1">
            <div className="p-1 rounded bg-white border border-[#221E1B]/8 text-center">
              <div className="text-[6px] text-[#736B63]">Tenants</div>
              <div className="font-serif font-semibold text-[8px] text-[#221E1B]">29</div>
            </div>
            <div className="p-1 rounded bg-white border border-[#221E1B]/8 text-center">
              <div className="text-[6px] text-[#736B63]">Workspaces</div>
              <div className="font-serif font-semibold text-[8px] text-[#C46849]">93</div>
            </div>
            <div className="p-1 rounded bg-white border border-[#221E1B]/8 text-center">
              <div className="text-[6px] text-[#736B63]">Users</div>
              <div className="font-serif font-semibold text-[8px] text-[#221E1B]">938</div>
            </div>
            <div className="p-1 rounded bg-white border border-[#221E1B]/8 text-center">
              <div className="text-[6px] text-[#736B63]">Uptime</div>
              <div className="font-serif font-semibold text-[8px] text-[#221E1B]">33d</div>
            </div>
          </div>

          {/* Revenue Chart Simulation */}
          <div className="p-1.5 rounded bg-white border border-[#221E1B]/8 flex items-end gap-1 h-12">
            <div className="flex-1 bg-[#EBE3D7] rounded-t h-[40%]" />
            <div className="flex-1 bg-[#EBE3D7] rounded-t h-[55%]" />
            <div className="flex-1 bg-[#D5A98C] rounded-t h-[70%]" />
            <div className="flex-1 bg-[#C46849] rounded-t h-[88%]" />
            <div className="flex-1 bg-[#873F30] rounded-t h-[100%]" />
          </div>
        </div>
      </div>

      {/* Laptop Base */}
      <div className="w-[96%] h-1.5 bg-[#221E1B] rounded-b-md shadow-md z-0" />
    </div>
  );
}

/**
 * 4. Card 04 Mockup: Scheduling & Workforce Management Laptop with Leaf
 * Exactly matching bottom Card 04 in the reference image
 */
export function SchedulingLaptopMockup() {
  return (
    <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-[#EAE2D5] via-[#DDD3C2] to-[#CABBA6] p-3 flex flex-col justify-end items-center select-none shadow-inner">
      {/* Decorative leaf branch on the left */}
      <div
        className="pointer-events-none absolute -top-4 -left-4 w-20 h-20 opacity-30 z-20"
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-[#556B2F]">
          <path d="M10 80 Q 50 30 90 20 Q 50 60 10 80 Z" />
          <path d="M30 60 Q 20 40 10 45 Z" />
          <path d="M50 45 Q 40 25 30 30 Z" />
        </svg>
      </div>

      {/* Laptop Screen showing Timeline Calendar */}
      <div className="relative z-10 w-[90%] sm:w-[86%] aspect-[16/10] bg-[#FFFFFF] rounded-t-lg border-2 border-[#221E1B] shadow-xl overflow-hidden flex flex-col text-[8px]">
        {/* Header Bar */}
        <div className="bg-[#FAF6F0] px-2 py-1 border-b border-[#221E1B]/8 flex justify-between items-center text-[7px] text-[#736B63]">
          <span className="font-serif font-medium text-[#221E1B]">Weekly Schedule</span>
          <span className="font-mono text-[#C46849]">All Shifts Staffed</span>
        </div>

        {/* Schedule Timeline Grid */}
        <div className="flex-1 p-1.5 space-y-1 bg-[#FAF6F0]">
          <div className="flex items-center gap-1">
            <span className="w-10 text-[6px] text-[#736B63] truncate">Suite A</span>
            <div className="flex-1 h-3 rounded bg-[#C46849] text-white px-1 text-[6px] flex items-center font-mono">
              09:00 - 13:00 Confirmed
            </div>
          </div>

          <div className="flex items-center gap-1">
            <span className="w-10 text-[6px] text-[#736B63] truncate">Suite B</span>
            <div className="w-1/3" />
            <div className="flex-1 h-3 rounded bg-[#D5A98C] text-[#221E1B] px-1 text-[6px] flex items-center font-mono">
              13:30 - 17:00 Ready
            </div>
          </div>

          <div className="flex items-center gap-1">
            <span className="w-10 text-[6px] text-[#736B63] truncate">Field Crew</span>
            <div className="w-1/4" />
            <div className="flex-1 h-3 rounded bg-[#EBE3D7] border border-[#221E1B]/15 text-[#221E1B] px-1 text-[6px] flex items-center font-mono">
              10:00 - 16:00 Dispatched
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Base */}
      <div className="w-[96%] h-1.5 bg-[#221E1B] rounded-b-md shadow-md z-0" />
    </div>
  );
}
