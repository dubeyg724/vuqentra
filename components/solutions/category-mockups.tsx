"use client";

import React from "react";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Layers,
  Lock,
  Network,
  Smartphone,
  Users,
  UtensilsCrossed,
  Wrench,
  Zap,
} from "lucide-react";

/**
 * CATEGORY 01 — Property & Rental Management Mockup
 * Visual: A premium property management dashboard with property cards,
 * occupancy indicators, resident information and a modern interface.
 */
export function PropertyManagementMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Browser Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/10 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#221E1B]/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#221E1B]/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#221E1B]/20" />
          <span className="ml-2 font-mono text-[#736B63] font-medium hidden sm:inline">
            operations.portfolio/overview
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-[#EBE3D7] text-[#221E1B] font-semibold">
            PORTFOLIO ACTIVE
          </span>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-4 sm:p-5 space-y-4 flex-1">
        {/* Metric Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <div className="flex items-center gap-1.5 text-[10px] text-[#736B63]">
              <Building2 className="w-3.5 h-3.5 text-[#C46849]" />
              <span>Occupancy</span>
            </div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-1">
              97.2%
            </div>
            <div className="w-full bg-[#EBE3D7] h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div className="bg-[#C46849] h-full rounded-full w-[97%]" />
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <div className="flex items-center gap-1.5 text-[10px] text-[#736B63]">
              <Users className="w-3.5 h-3.5 text-[#C46849]" />
              <span>Active Leases</span>
            </div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-1">
              142 Units
            </div>
            <div className="text-[10px] text-[#C46849] font-mono mt-1">
              +4 Renewed MTD
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
            <div className="flex items-center gap-1.5 text-[10px] text-[#736B63]">
              <Wrench className="w-3.5 h-3.5 text-[#C46849]" />
              <span>Maintenance</span>
            </div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-1">
              2 Dispatched
            </div>
            <div className="text-[10px] text-[#736B63] font-mono mt-1">
              0 Critical
            </div>
          </div>
        </div>

        {/* Property Cards Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-[#EBE3D7]/40 border border-[#221E1B]/8 flex items-center justify-between">
            <div>
              <div className="font-serif font-medium text-[#221E1B]">Riverfront Lofts</div>
              <div className="text-[10px] text-[#736B63] mt-0.5">24 Units &bull; 100% Leased</div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#C46849]/15 text-[#C46849] text-[10px] font-mono font-medium">
              Optimal
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#EBE3D7]/40 border border-[#221E1B]/8 flex items-center justify-between">
            <div>
              <div className="font-serif font-medium text-[#221E1B]">Highland Plaza Suites</div>
              <div className="text-[10px] text-[#736B63] mt-0.5">38 Units &bull; 94.7% Leased</div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#EBE3D7] text-[#221E1B] text-[10px] font-mono font-medium">
              2 Open
            </span>
          </div>
        </div>

        {/* Resident & Lease Ledger */}
        <div className="rounded-xl border border-[#221E1B]/8 overflow-hidden bg-white">
          <div className="px-3 py-2 bg-[#F5F0E8]/80 border-b border-[#221E1B]/8 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#736B63] flex items-center justify-between">
            <span>Resident Ledger</span>
            <span>Rent Collection</span>
          </div>
          <div className="divide-y divide-[#221E1B]/6 text-[11px]">
            <div className="px-3 py-2 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#221E1B]">Unit 402</span>
                <span className="text-[#736B63] ml-2 font-mono">Lease to 2026</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#D5A98C]/25 text-[#873F30] text-[10px] font-mono font-medium">
                Paid Current
              </span>
            </div>
            <div className="px-3 py-2 flex items-center justify-between">
              <div>
                <span className="font-medium text-[#221E1B]">Unit 215</span>
                <span className="text-[#736B63] ml-2 font-mono">Renewal Pending</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#EBE3D7] text-[#221E1B] text-[10px] font-mono font-medium">
                In Review
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
          Automated Rent Scheduling Active
        </span>
        <span className="text-[#C46849]">PostgreSQL &bull; Prisma</span>
      </div>
    </div>
  );
}

/**
 * CATEGORY 02 — POS & Business Operations Mockup
 * Visual: A restaurant POS terminal with billing interface,
 * product grid and inventory dashboard.
 */
export function PosOperationsMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#873F30] text-white text-[11px]">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#D5A98C]" />
          <span className="font-serif font-medium tracking-wide">
            POS Terminal &bull; Station 01
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-1.5 py-0.5 rounded bg-white/15">Table 12 Active</span>
          <span className="px-1.5 py-0.5 rounded bg-[#D5A98C] text-[#873F30] font-semibold">
            Offline Ready
          </span>
        </div>
      </div>

      {/* POS Workstation Body */}
      <div className="p-4 sm:p-5 space-y-3.5 flex-1">
        {/* Product Grid Shortcut Buttons */}
        <div>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#736B63] mb-2">
            Quick Item Grid
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#221E1B]/8 text-center hover:border-[#C46849] transition-colors cursor-pointer">
              <div className="font-serif text-[11px] font-medium text-[#221E1B]">Tagliatelle</div>
              <div className="font-mono text-[10px] text-[#C46849] mt-0.5">$24.00</div>
            </div>
            <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#221E1B]/8 text-center hover:border-[#C46849] transition-colors cursor-pointer">
              <div className="font-serif text-[11px] font-medium text-[#221E1B]">Salmon</div>
              <div className="font-mono text-[10px] text-[#C46849] mt-0.5">$32.00</div>
            </div>
            <div className="p-2 rounded-lg bg-[#F5F0E8] border border-[#221E1B]/8 text-center hover:border-[#C46849] transition-colors cursor-pointer">
              <div className="font-serif text-[11px] font-medium text-[#221E1B]">Artisan Tonic</div>
              <div className="font-mono text-[10px] text-[#C46849] mt-0.5">$8.00</div>
            </div>
          </div>
        </div>

        {/* Live Order Ticket */}
        <div className="p-3 rounded-xl bg-[#F5F0E8]/70 border border-[#221E1B]/8 space-y-2">
          <div className="flex items-center justify-between pb-1.5 border-b border-[#221E1B]/8 font-mono text-[10px]">
            <span className="font-semibold text-[#221E1B]">Order #284 &bull; Dine-In</span>
            <span className="text-[#736B63]">Covers: 2</span>
          </div>

          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span>2x Artisan Tagliatelle</span>
              <span className="font-mono text-[#221E1B]">$48.00</span>
            </div>
            <div className="flex justify-between">
              <span>1x Pan-Seared Salmon</span>
              <span className="font-mono text-[#221E1B]">$32.00</span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#221E1B]/8 flex justify-between items-baseline font-serif">
            <span className="text-xs text-[#736B63]">Total Balance:</span>
            <span className="text-sm font-medium text-[#C46849]">$86.40</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <div className="flex-1 py-2 px-3 rounded-xl bg-[#C46849] text-white text-center font-mono text-xs font-semibold tracking-wide">
            Send to Kitchen &rarr;
          </div>
          <div className="py-2 px-3 rounded-xl bg-[#EBE3D7] text-[#221E1B] font-mono text-xs font-medium">
            Split Bill
          </div>
        </div>
      </div>

      {/* Inventory Feeds Pill */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#873F30]" />
          Stock Depletion: Synced Live
        </span>
        <span className="text-[#873F30]">Thermal API</span>
      </div>
    </div>
  );
}

/**
 * CATEGORY 03 — SaaS & Multi-Tenant Platforms Mockup
 * Visual: A sophisticated SaaS analytics dashboard with sidebar navigation
 * and business analytics.
 */
export function SaasPlatformMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/10 text-[11px]">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-[#C46849]" />
          <span className="font-serif font-medium text-[#221E1B]">
            Tenant Console &bull; Cluster Alpha
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-[#C46849]/15 text-[#C46849] font-medium">
            Strict Schema Isolation
          </span>
        </div>
      </div>

      {/* Split Console: Mini Sidebar + Analytics */}
      <div className="flex flex-1">
        {/* Mini Sidebar */}
        <div className="w-28 sm:w-32 bg-[#F5F0E8]/60 border-r border-[#221E1B]/8 p-2.5 space-y-1 hidden sm:block">
          <div className="px-2 py-1.5 rounded-lg bg-white border border-[#221E1B]/8 font-medium text-[#C46849] text-[11px]">
            Analytics
          </div>
          <div className="px-2 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] text-[11px]">
            Tenants
          </div>
          <div className="px-2 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] text-[11px]">
            Billing &amp; MRR
          </div>
          <div className="px-2 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] text-[11px]">
            Permissions
          </div>
          <div className="px-2 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] text-[11px]">
            Audit Logs
          </div>
        </div>

        {/* Analytics Workspace */}
        <div className="flex-1 p-4 space-y-3.5">
          {/* Top Key Metrics */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
              <div className="text-[10px] text-[#736B63]">Active Workspaces</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
                2,840
              </div>
              <div className="text-[10px] text-[#C46849] font-mono mt-0.5">+18% MoM</div>
            </div>

            <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/6">
              <div className="text-[10px] text-[#736B63]">Subscription Mix</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
                Enterprise
              </div>
              <div className="text-[10px] text-[#736B63] font-mono mt-0.5">42% Pro &bull; 58% Ent</div>
            </div>
          </div>

          {/* Bar Chart Simulation */}
          <div className="p-3 rounded-xl bg-[#EBE3D7]/30 border border-[#221E1B]/8 space-y-2">
            <div className="flex justify-between items-center text-[10px] font-mono text-[#736B63]">
              <span>Monthly Subscription Growth</span>
              <span className="text-[#C46849] font-semibold">Simulated Telemetry</span>
            </div>
            <div className="flex items-end gap-2 h-14 pt-2">
              <div className="flex-1 bg-[#EBE3D7] rounded-t h-[45%]" />
              <div className="flex-1 bg-[#EBE3D7] rounded-t h-[60%]" />
              <div className="flex-1 bg-[#D5A98C] rounded-t h-[75%]" />
              <div className="flex-1 bg-[#C46849] rounded-t h-[92%]" />
              <div className="flex-1 bg-[#873F30] rounded-t h-[100%]" />
            </div>
          </div>

          {/* Role-Based Access Matrix Pill */}
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/8 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#C46849]" />
              <span className="font-medium text-[#221E1B]">Role-Based Access Control</span>
            </div>
            <span className="text-[10px] font-mono text-[#C46849]">SSO Enabled</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span>Multi-Tenant DB &bull; Centralized Auth</span>
        <span className="text-[#C46849]">Stripe Connect</span>
      </div>
    </div>
  );
}

/**
 * CATEGORY 04 — Scheduling & Workforce Management Mockup
 * Visual: A modern calendar and scheduling application.
 */
export function SchedulingMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Calendar Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/10 text-[11px]">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-[#C46849]" />
          <span className="font-serif font-medium text-[#221E1B]">
            Workforce Timeline
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#C46849]/15 text-[#C46849] font-mono text-[10px]">
          Live Resource View
        </span>
      </div>

      {/* Timeline Schedule Lanes */}
      <div className="p-4 space-y-3 flex-1">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#736B63] pb-1 border-b border-[#221E1B]/8">
          <span>Resource Lanes</span>
          <span>Timeline: Today</span>
        </div>

        {/* Lane 1 */}
        <div className="space-y-1">
          <div className="text-[10px] font-medium text-[#221E1B]">Production Suite A</div>
          <div className="p-2 rounded-lg bg-[#F5F0E8] border-l-4 border-l-[#C46849] border border-[#221E1B]/6 flex items-center justify-between">
            <div>
              <div className="font-medium text-[#221E1B]">Session Recording</div>
              <div className="text-[10px] text-[#736B63] flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-[#C46849]" />
                <span>09:00 &ndash; 13:00 &bull; Lead Assigned</span>
              </div>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#D5A98C]/25 text-[#873F30] font-semibold">
              Active
            </span>
          </div>
        </div>

        {/* Lane 2 */}
        <div className="space-y-1">
          <div className="text-[10px] font-medium text-[#221E1B]">Mobile Crew Alpha</div>
          <div className="p-2 rounded-lg bg-[#F5F0E8] border-l-4 border-l-[#D5A98C] border border-[#221E1B]/6 flex items-center justify-between">
            <div>
              <div className="font-medium text-[#221E1B]">On-Site Maintenance</div>
              <div className="text-[10px] text-[#736B63] flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-[#D5A98C]" />
                <span>14:00 &ndash; 18:00 &bull; Dispatch 4</span>
              </div>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#EBE3D7] text-[#221E1B]">
              Scheduled
            </span>
          </div>
        </div>
      </div>

      {/* Footer Conflict Check */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#C46849]" />
          0 Conflicts Detected
        </span>
        <span className="text-[#C46849]">Auto-Balanced</span>
      </div>
    </div>
  );
}

/**
 * CATEGORY 05 — Customer & Resident Portals Mockup
 * Visual: A mobile application and customer self-service portal.
 */
export function CustomerPortalMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Mobile Shell Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#221E1B] text-white text-[11px]">
        <div className="flex items-center gap-2">
          <Smartphone className="w-3.5 h-3.5 text-[#D5A98C]" />
          <span className="font-serif font-medium">Resident Mobile Hub</span>
        </div>
        <span className="text-[10px] font-mono text-[#D5A98C]">PWA &bull; iOS &bull; Android</span>
      </div>

      {/* Quick Tiles + Live Service Status */}
      <div className="p-4 space-y-3 flex-1">
        {/* Quick Action Tiles */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/8 text-center hover:border-[#C46849] transition-colors cursor-pointer">
            <CreditCard className="w-4 h-4 text-[#C46849] mx-auto mb-1" />
            <div className="font-medium text-[#221E1B] text-[11px]">Pay Invoice</div>
            <div className="text-[9px] text-[#736B63] font-mono">Auto-Pay On</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/8 text-center hover:border-[#C46849] transition-colors cursor-pointer">
            <Wrench className="w-4 h-4 text-[#C46849] mx-auto mb-1" />
            <div className="font-medium text-[#221E1B] text-[11px]">Request Service</div>
            <div className="text-[9px] text-[#736B63] font-mono">Direct Dispatch</div>
          </div>
        </div>

        {/* Request Tracker */}
        <div className="p-2.5 rounded-xl bg-[#EBE3D7]/40 border border-[#221E1B]/8 space-y-1.5">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#736B63]">
            <span>Ticket #SR-409</span>
            <span className="text-[#C46849] font-medium">In Progress</span>
          </div>
          <div className="font-medium text-[#221E1B]">Lighting Fixture Inspection</div>
          <div className="flex items-center gap-1.5 pt-1">
            <div className="h-1.5 flex-1 rounded-full bg-[#C46849]" />
            <div className="h-1.5 flex-1 rounded-full bg-[#C46849]" />
            <div className="h-1.5 flex-1 rounded-full bg-[#EBE3D7]" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span>Contactless Access &amp; Billing</span>
        <span className="text-[#C46849]">Stripe Elements</span>
      </div>
    </div>
  );
}

/**
 * CATEGORY 06 — Integrations & Automation Mockup
 * Visual: A clean API integration and workflow visualization.
 */
export function IntegrationAutomationMockup() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl border border-[#221E1B]/12 shadow-[0_15px_35px_-10px_rgba(34,30,27,0.08)] overflow-hidden text-xs text-[#221E1B] select-none flex flex-col justify-between">
      {/* Workflow Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#221E1B]/10 text-[11px]">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#C46849]" />
          <span className="font-serif font-medium text-[#221E1B]">
            Automated Event Pipeline
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#C46849]/15 text-[#C46849] font-mono text-[10px]">
          200 OK &bull; 14ms
        </span>
      </div>

      {/* Connected Nodes Architecture */}
      <div className="p-4 space-y-2.5 flex-1">
        {/* Node 1: Webhook Event Ingestion */}
        <div className="p-2 rounded-xl bg-[#F5F0E8] border border-[#221E1B]/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#C46849] text-white flex items-center justify-center font-mono text-[10px]">
              IN
            </div>
            <div>
              <div className="font-medium text-[#221E1B]">Transaction Ingestion</div>
              <div className="text-[9px] font-mono text-[#736B63]">Webhook &bull; Payload Validated</div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-[#C46849]">Zero Loss</span>
        </div>

        {/* Downward Connector Arrow */}
        <div className="text-center text-[#736B63] font-mono text-[10px] leading-none">
          &darr;
        </div>

        {/* Node 2: Multi-Destination Dispatch */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2 rounded-xl bg-[#EBE3D7]/50 border border-[#221E1B]/8">
            <div className="text-[10px] font-medium text-[#221E1B]">Xero Sync</div>
            <div className="text-[9px] text-[#736B63] font-mono mt-0.5">Ledger Balanced</div>
          </div>
          <div className="p-2 rounded-xl bg-[#EBE3D7]/50 border border-[#221E1B]/8">
            <div className="text-[10px] font-medium text-[#221E1B]">Payment Gate</div>
            <div className="text-[9px] text-[#736B63] font-mono mt-0.5">Settled via ACH</div>
          </div>
        </div>
      </div>

      {/* Telemetry Footer */}
      <div className="px-4 py-2.5 bg-[#F5F0E8]/70 border-t border-[#221E1B]/8 flex items-center justify-between text-[11px] font-mono text-[#736B63]">
        <span className="flex items-center gap-1.5">
          <Network className="w-3.5 h-3.5 text-[#C46849]" />
          Bi-Directional Middleware
        </span>
        <span className="text-[#C46849]">BullMQ &bull; Redis</span>
      </div>
    </div>
  );
}

/**
 * Universal Mockup Dispatcher based on visualType
 */
export function CategoryVisual({
  visualType,
}: {
  visualType: string;
}) {
  switch (visualType) {
    case "property-management":
      return <PropertyManagementMockup />;
    case "pos-operations":
      return <PosOperationsMockup />;
    case "saas-platforms":
      return <SaasPlatformMockup />;
    case "scheduling-workforce":
      return <SchedulingMockup />;
    case "customer-portals":
      return <CustomerPortalMockup />;
    case "integrations-automation":
      return <IntegrationAutomationMockup />;
    default:
      return <PropertyManagementMockup />;
  }
}
