"use client";

import React from "react";
import {
  Bell,
  Calendar,
  Clock,
  CreditCard,
  Home,
  Key,
  Layers,
  Server,
  User,
  UtensilsCrossed,
} from "lucide-react";

/**
 * 01 — Mobile View for SaaS: Executive Cluster Companion
 */
export function SaasMobileView() {
  return (
    <div className="w-full h-full bg-[#FAF6F0] flex flex-col justify-between text-[10px] text-[#221E1B]">
      {/* Top Bar / Notch */}
      <div className="pt-2 px-3 pb-1.5 flex items-center justify-between border-b border-[#221E1B]/8 bg-white">
        <div className="flex items-center gap-1.5">
          <Server className="w-3 h-3 text-[#C46849]" />
          <span className="font-serif font-medium text-[11px] text-[#221E1B]">Cluster Alpha</span>
        </div>
        <span className="px-1.5 py-0.5 rounded-full bg-[#C46849]/15 text-[#C46849] font-mono text-[8px] font-semibold">
          99.99%
        </span>
      </div>

      {/* Screen Body */}
      <div className="p-2.5 space-y-2 flex-1 overflow-hidden">
        {/* Health Score Card */}
        <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs">
          <div className="flex items-center justify-between text-[9px] text-[#736B63] font-mono">
            <span>Tenant Health</span>
            <span className="text-[#C46849]">Optimal</span>
          </div>
          <div className="font-serif font-medium text-xs text-[#221E1B] mt-0.5">
            4,180 Nodes Synced
          </div>
          <div className="w-full bg-[#EBE3D7] h-1.5 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-[#C46849] h-full rounded-full w-[96%]" />
          </div>
        </div>

        {/* Rapid Alert Feed */}
        <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#736B63]">
            <span>Active Alerts</span>
            <span>0 Blockers</span>
          </div>
          <div className="p-1 rounded bg-[#FAF6F0] border border-[#221E1B]/6 flex items-center justify-between text-[9px]">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
              <span className="truncate">Auto-Scale +2 Nodes</span>
            </div>
            <span className="font-mono text-[7px] text-[#736B63]">2m</span>
          </div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="px-3 py-1.5 bg-white border-t border-[#221E1B]/8 flex items-center justify-between text-[8px] font-mono text-[#736B63]">
        <span>WebSocket Stream</span>
        <span className="text-[#C46849]">11ms</span>
      </div>
    </div>
  );
}

/**
 * 02 — Mobile View for POS: Server / Floor Manager Map
 */
export function PosMobileView() {
  return (
    <div className="w-full h-full bg-[#FAF6F0] flex flex-col justify-between text-[10px] text-[#221E1B]">
      {/* Top Header */}
      <div className="pt-2 px-3 pb-1.5 flex items-center justify-between border-b border-[#221E1B]/8 bg-white">
        <div className="flex items-center gap-1.5">
          <UtensilsCrossed className="w-3 h-3 text-[#C46849]" />
          <span className="font-serif font-medium text-[11px] text-[#221E1B]">Floor Map</span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-[#FAF6F0] font-mono text-[8px]">
          14 / 16 Tables
        </span>
      </div>

      {/* Floor Status Tiles */}
      <div className="p-2.5 space-y-1.5 flex-1 overflow-hidden">
        <div className="grid grid-cols-2 gap-1.5">
          <div className="p-1.5 rounded-lg bg-white border-l-3 border-l-[#C46849] border border-[#221E1B]/8">
            <div className="flex justify-between font-serif font-medium text-[10px]">
              <span>Table 12</span>
              <span className="text-[#C46849] font-mono text-[8px]">$69.12</span>
            </div>
            <div className="text-[8px] text-[#736B63]">Dessert Course</div>
          </div>

          <div className="p-1.5 rounded-lg bg-white border-l-3 border-l-[#873F30] border border-[#221E1B]/8">
            <div className="flex justify-between font-serif font-medium text-[10px]">
              <span>Table 04</span>
              <span className="text-[#873F30] font-mono text-[8px]">Cooking</span>
            </div>
            <div className="text-[8px] text-[#736B63]">Mains Fired</div>
          </div>
        </div>

        {/* Quick Order Notification */}
        <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#736B63]">
            <span>Recent Ticket</span>
            <span>Tender Ready</span>
          </div>
          <div className="font-serif font-medium text-[10px] text-[#221E1B]">
            Table 14 &bull; 3 Covers
          </div>
          <div className="text-[8px] text-[#C46849] font-mono">
            Payment Requested: NFC Tap
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-2 bg-white border-t border-[#221E1B]/8">
        <div className="py-1 rounded-lg bg-[#C46849] text-white text-center font-mono text-[9px] font-medium">
          New Table Order &rarr;
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — Mobile View for Mobile Applications: Consumer / Resident App
 * Home screen, service cards, account summary, notifications, bottom navigation.
 */
export function ConsumerAppMobileView() {
  return (
    <div className="w-full h-full bg-[#FAF6F0] flex flex-col justify-between text-[10px] text-[#221E1B]">
      {/* Top Mobile App Bar with Greeting */}
      <div className="pt-2 px-3 pb-2 bg-white border-b border-[#221E1B]/8">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[8px] font-mono uppercase tracking-wider text-[#736B63]">
              Welcome back
            </div>
            <div className="font-serif font-medium text-xs text-[#221E1B]">
              Marcus Vogel
            </div>
          </div>
          <div className="w-6 h-6 rounded-full bg-[#EBE3D7] border border-[#221E1B]/15 flex items-center justify-center font-serif text-[9px] font-bold text-[#221E1B]">
            MV
          </div>
        </div>
      </div>

      {/* Scrollable Mobile Body */}
      <div className="p-2.5 space-y-2 flex-1 overflow-hidden">
        {/* Service Cards (2 tiles) */}
        <div className="grid grid-cols-2 gap-1.5">
          <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs">
            <Key className="w-3.5 h-3.5 text-[#C46849] mb-1" />
            <div className="font-serif font-medium text-[10px] text-[#221E1B]">Digital Key</div>
            <div className="text-[8px] text-[#736B63]">Tap to Unlock</div>
          </div>
          <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs">
            <CreditCard className="w-3.5 h-3.5 text-[#C46849] mb-1" />
            <div className="font-serif font-medium text-[10px] text-[#221E1B]">Pay Invoice</div>
            <div className="text-[8px] text-[#736B63]">1-Click Apple Pay</div>
          </div>
        </div>

        {/* Account / Service Progress Card */}
        <div className="p-2.5 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#736B63]">
            <span>Active Service</span>
            <span className="text-[#C46849] font-medium">In Transit</span>
          </div>
          <div className="font-serif font-medium text-[10px] text-[#221E1B]">
            Concierge Dispatch #402
          </div>
          <div className="flex items-center gap-1 pt-1">
            <div className="h-1 flex-1 rounded-full bg-[#C46849]" />
            <div className="h-1 flex-1 rounded-full bg-[#C46849]" />
            <div className="h-1 flex-1 rounded-full bg-[#EBE3D7]" />
          </div>
        </div>

        {/* Notification Pill */}
        <div className="p-1.5 rounded-lg bg-[#EBE3D7]/60 border border-[#221E1B]/8 flex items-center gap-1.5 text-[8px]">
          <Bell className="w-3 h-3 text-[#C46849] shrink-0" />
          <span className="truncate">Visitor pass authorized for Unit 402</span>
        </div>
      </div>

      {/* Bottom Mobile Tab Bar */}
      <div className="px-3 py-1.5 bg-white border-t border-[#221E1B]/8 flex items-center justify-around text-[7px] font-mono text-[#736B63]">
        <div className="flex flex-col items-center text-[#C46849] font-semibold">
          <Home className="w-3 h-3" />
          <span>Home</span>
        </div>
        <div className="flex flex-col items-center hover:text-[#221E1B]">
          <Layers className="w-3 h-3" />
          <span>Services</span>
        </div>
        <div className="flex flex-col items-center hover:text-[#221E1B]">
          <Calendar className="w-3 h-3" />
          <span>Bookings</span>
        </div>
        <div className="flex flex-col items-center hover:text-[#221E1B]">
          <User className="w-3 h-3" />
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Mobile View for Operations: Field Dispatch Companion
 */
export function OperationsMobileView() {
  return (
    <div className="w-full h-full bg-[#FAF6F0] flex flex-col justify-between text-[10px] text-[#221E1B]">
      {/* Top Header */}
      <div className="pt-2 px-3 pb-1.5 flex items-center justify-between border-b border-[#221E1B]/8 bg-white">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3 h-3 text-[#C46849]" />
          <span className="font-serif font-medium text-[11px] text-[#221E1B]">Field Shift</span>
        </div>
        <span className="px-1.5 py-0.5 rounded-full bg-[#C46849]/15 text-[#C46849] font-mono text-[8px]">
          Shift Active
        </span>
      </div>

      {/* Assigned Tasks Feed */}
      <div className="p-2.5 space-y-1.5 flex-1 overflow-hidden">
        <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#736B63]">
            <span>Task #902</span>
            <span className="text-[#C46849]">In Progress</span>
          </div>
          <div className="font-serif font-medium text-[10px] text-[#221E1B]">
            Suite A Dolby Atmos Check
          </div>
          <div className="text-[8px] text-[#736B63] flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-[#C46849]" />
            <span>09:00 - 13:00 Allocated</span>
          </div>
        </div>

        <div className="p-2 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#736B63]">
            <span>Task #903</span>
            <span>Next Up</span>
          </div>
          <div className="font-serif font-medium text-[10px] text-[#221E1B]">
            Client Review &amp; Signoff
          </div>
          <div className="text-[8px] text-[#736B63] flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-[#736B63]" />
            <span>14:00 Scheduled</span>
          </div>
        </div>
      </div>

      {/* Bottom Check-in Button */}
      <div className="p-2 bg-white border-t border-[#221E1B]/8">
        <div className="py-1 rounded-lg bg-[#221E1B] text-white text-center font-mono text-[9px] font-medium">
          Upload Milestone Report &rarr;
        </div>
      </div>
    </div>
  );
}

/**
 * Universal Mobile Switcher
 */
export function DynamicMobilePreview({ categoryId }: { categoryId: string }) {
  switch (categoryId) {
    case "saas-platforms":
      return <SaasMobileView />;
    case "pos-business-systems":
      return <PosMobileView />;
    case "mobile-applications":
      return <ConsumerAppMobileView />;
    case "business-management-tools":
      return <OperationsMobileView />;
    default:
      return <SaasMobileView />;
  }
}
