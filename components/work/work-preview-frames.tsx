"use client";

import React from "react";
import {
  Building2,
  Calendar,
  CreditCard,
  FileText,
  LayoutDashboard,
  MapPin,
  Search,
  Users,
  Wrench,
} from "lucide-react";

/**
 * 01 — Stayora in a realistic MacBook / Laptop frame
 */
export function StayoraLaptopFrame() {
  const sidebar = [
    { label: "Properties", icon: Building2, active: true },
    { label: "Residents", icon: Users, active: false },
    { label: "Leases", icon: FileText, active: false },
    { label: "Payments", icon: CreditCard, active: false },
    { label: "Maintenance", icon: Wrench, active: false },
  ];

  const ledger = [
    { unit: "Room 204 • Residency", status: "Paid", tag: "bg-[#E9EFEA] text-[#2A5342]" },
    { unit: "Bed 108B • Student Wing", status: "Lease Active", tag: "bg-[#F5EFE6] text-[#B34A24]" },
    { unit: "Unit 302 • AC Check", status: "Assigned", tag: "bg-[#F8F4EC] text-[#5C544D]" },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center p-4 sm:p-6 bg-[#F5EFE6]">
      {/* Laptop Screen */}
      <div className="mx-auto w-[96%] rounded-t-[14px] bg-[#1A1715] p-2 pb-2.5 shadow-[0_22px_44px_-14px_rgba(26,23,21,0.3)] border border-white/10">
        <div className="rounded-[8px] bg-[#FBF8F3] overflow-hidden border border-black/10">
          {/* App Top Bar */}
          <div className="px-3.5 py-2 bg-white border-b border-[#1A1715]/8 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-[#C85A32] text-white text-[10px] font-semibold flex items-center justify-center">
                B
              </span>
              <span className="font-semibold text-[#1A1715]">BookItStays</span>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#B34A24] font-medium">
              Property Operations
            </span>
          </div>

          {/* App Body */}
          <div className="grid grid-cols-12 min-h-[205px]">
            <aside className="hidden sm:block col-span-4 bg-[#F8F4EC] border-r border-[#1A1715]/8 p-2.5 space-y-1">
              {sidebar.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[10px] font-medium ${
                      item.active ? "bg-[#C85A32] text-white" : "text-[#5C544D]"
                    }`}
                  >
                    <Icon className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                );
              })}
            </aside>

            <div className="col-span-12 sm:col-span-8 p-3.5 space-y-3 bg-[#FCFBF8]">
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white border border-[#1A1715]/8 rounded-lg p-2">
                  <div className="text-[9px] text-[#5C544D]">Properties</div>
                  <div className="text-sm font-semibold text-[#1A1715] mt-0.5">Blocks</div>
                </div>
                <div className="bg-white border border-[#1A1715]/8 rounded-lg p-2">
                  <div className="text-[9px] text-[#5C544D]">Residents</div>
                  <div className="text-sm font-semibold text-[#1A1715] mt-0.5">Active</div>
                </div>
                <div className="bg-white border border-[#1A1715]/8 rounded-lg p-2">
                  <div className="text-[9px] text-[#5C544D]">Leases</div>
                  <div className="text-sm font-semibold text-[#C85A32] mt-0.5">Digital</div>
                </div>
              </div>

              <div className="bg-white border border-[#1A1715]/8 rounded-lg divide-y divide-[#1A1715]/8">
                {ledger.map((row) => (
                  <div
                    key={row.unit}
                    className="px-2.5 py-2 flex items-center justify-between gap-2 text-[10px]"
                  >
                    <span className="font-medium text-[#1A1715] truncate">{row.unit}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium shrink-0 ${row.tag}`}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Silver Aluminum Base */}
      <div className="mx-auto w-full h-2.5 rounded-b-lg bg-gradient-to-b from-[#ECEAE5] to-[#BCB5AC] border-t border-white/70 shadow-md">
        <div className="mx-auto w-14 h-1 rounded-b bg-[#A69E95]" />
      </div>
    </div>
  );
}

/**
 * 02 — MyPOS in a realistic Landscape Tablet frame
 */
export function MyPosTabletFrame() {
  const menuItems = [
    { name: "Masala Chai", price: "₹45", tone: "bg-[#EFE1D5]" },
    { name: "Cold Brew", price: "₹140", tone: "bg-[#DFD2C3]" },
    { name: "Sourdough Toast", price: "₹190", tone: "bg-[#DCE2DB]" },
    { name: "Paneer Wrap", price: "₹210", tone: "bg-[#E9DDD4]" },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 bg-[#F8F4EC]">
      {/* Landscape Tablet Hardware Bezel */}
      <div className="w-full rounded-[20px] p-[2px] bg-gradient-to-br from-[#CFC8BE] to-[#7D756C] shadow-[0_22px_45px_-16px_rgba(26,23,21,0.28)]">
        <div className="relative rounded-[18px] bg-[#1A1715] p-2.5 sm:p-3">
          <span
            className="hidden sm:block absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/20"
            aria-hidden="true"
          />

          <div className="rounded-[10px] bg-white overflow-hidden grid grid-cols-12 min-h-[210px] text-[#1A1715]">
            {/* Menu Grid */}
            <div className="col-span-7 p-3 space-y-2.5 bg-[#FBF8F3] border-r border-[#1A1715]/8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold">MyPOS Register</span>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-white border border-[#1A1715]/10 text-[#5C544D]">
                  All Items
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {menuItems.map((item) => (
                  <div
                    key={item.name}
                    className="bg-white border border-[#1A1715]/8 rounded-lg p-2 space-y-1.5"
                  >
                    <div className={`h-6 w-full rounded ${item.tone}`} />
                    <div className="flex items-center justify-between text-[9.5px]">
                      <span className="font-medium truncate">{item.name}</span>
                      <span className="text-[#5C544D]">{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Ticket & Billing Panel */}
            <div className="col-span-5 p-3 bg-white flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-[#1A1715]/8">
                  <span className="text-[10px] font-semibold">Current Order</span>
                  <span className="text-[9px] text-[#B34A24] font-medium">Table 04</span>
                </div>
                <div className="space-y-1.5 text-[9.5px]">
                  <div className="flex justify-between">
                    <span>2× Cold Brew</span>
                    <span className="font-medium">₹280</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1× Sourdough Toast</span>
                    <span className="font-medium">₹190</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#1A1715]/8 space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-[#5C544D]">Total</span>
                  <span className="font-semibold">₹470</span>
                </div>
                <div className="w-full py-1.5 rounded-md bg-[#C85A32] text-white text-center text-[10px] font-semibold">
                  Settle Bill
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
 * 03 — CrewTaskFlow Elevated Task Board Window
 */
export function CrewTaskFlowBoardFrame() {
  const columns = [
    {
      label: "TO DO",
      dot: "bg-[#1A1715]/40",
      tasks: [
        { title: "Review vendor API spec", owner: "AM", tag: "Backend" },
        { title: "Draft onboarding guide", owner: "JD", tag: "Docs" },
      ],
    },
    {
      label: "IN PROGRESS",
      dot: "bg-[#C85A32]",
      tasks: [
        { title: "Build role permissions", owner: "SK", tag: "Core" },
        { title: "Staging QA checklist", owner: "RM", tag: "QA" },
      ],
    },
    {
      label: "COMPLETE",
      dot: "bg-[#2A5342]",
      tasks: [
        { title: "Schema migration v1", owner: "AM", tag: "Database" },
        { title: "Design token audit", owner: "JD", tag: "UI" },
      ],
    },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 bg-[#DCE2DB]">
      <div className="w-full bg-[#FCFBF8] rounded-xl border border-[#1A1715]/10 shadow-[0_20px_44px_-16px_rgba(26,23,21,0.16)] overflow-hidden text-[#1A1715]">
        {/* Window Chrome */}
        <div className="px-4 py-2.5 bg-white border-b border-[#1A1715]/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-[#2A5342] text-white text-[9px] font-semibold flex items-center justify-center">
              CT
            </span>
            <span className="text-[11px] font-semibold">CrewTaskFlow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 h-1.5 rounded-full bg-[#F5EFE6] overflow-hidden">
              <div className="w-2/3 h-full bg-[#C85A32]" />
            </div>
            <span className="text-[9px] text-[#5C544D] font-medium">Sprint Board</span>
          </div>
        </div>

        {/* 3 Kanban Columns */}
        <div className="p-3.5 grid grid-cols-3 gap-2.5">
          {columns.map((col) => (
            <div key={col.label} className="space-y-2">
              <div className="flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wider text-[#5C544D]">
                <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                <span className="truncate">{col.label}</span>
              </div>
              <div className="space-y-1.5">
                {col.tasks.map((task) => (
                  <div
                    key={task.title}
                    className="bg-white border border-[#1A1715]/8 rounded-lg p-2 space-y-1.5"
                  >
                    <div className="text-[9.5px] font-medium leading-snug line-clamp-2">
                      {task.title}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-[#5C544D]">{task.tag}</span>
                      <span className="w-4 h-4 rounded-full bg-[#EFE7DA] text-[7.5px] font-semibold flex items-center justify-center">
                        {task.owner}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Squadora Analytics & Operations Dashboard
 */
export function SquadoraAnalyticsFrame() {
  const bars = [
    { label: "Ops", h: "48%", accent: false },
    { label: "Teams", h: "68%", accent: false },
    { label: "Projects", h: "58%", accent: false },
    { label: "Schedule", h: "84%", accent: true },
    { label: "Resources", h: "72%", accent: false },
  ];

  const feed = [
    "Resource schedule synced across teams",
    "Weekly milestone checkpoint updated",
    "Team roster permissions verified",
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-4 sm:p-6 bg-[#231F1C]">
      <div className="w-full bg-[#FBF8F3] rounded-xl border border-white/10 shadow-2xl overflow-hidden text-[#1A1715]">
        <div className="px-4 py-2.5 bg-white border-b border-[#1A1715]/8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-3.5 h-3.5 text-[#C85A32]" />
            <span className="text-[11px] font-semibold">Squadora Operations</span>
          </div>
          <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#F5EFE6] text-[#B34A24] font-medium">
            Analytics View
          </span>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Resource Allocation Bars */}
          <div className="sm:col-span-7 bg-white border border-[#1A1715]/8 rounded-lg p-3 flex flex-col justify-between">
            <div className="text-[10px] font-semibold mb-2">Resource Allocation</div>
            <div className="h-24 flex items-end justify-between gap-2 pt-2 border-b border-[#1A1715]/8">
              {bars.map((bar) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div
                    className={`w-full rounded-t-sm ${
                      bar.accent ? "bg-[#C85A32]" : "bg-[#D5A98C]"
                    }`}
                    style={{ height: bar.h }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-1 text-[8px] text-[#5C544D]">
              {bars.map((bar) => (
                <span key={bar.label} className="flex-1 text-center">
                  {bar.label}
                </span>
              ))}
            </div>
          </div>

          {/* Activity Stream */}
          <div className="sm:col-span-5 bg-white border border-[#1A1715]/8 rounded-lg p-3 space-y-2">
            <div className="text-[10px] font-semibold">Team Activity</div>
            <div className="space-y-1.5">
              {feed.map((entry) => (
                <div
                  key={entry}
                  className="flex items-start gap-2 rounded-md bg-[#F8F4EC] p-2 text-[9px] text-[#1A1715]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32] mt-1 shrink-0" />
                  <span className="leading-snug">{entry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Selected Experience 01 — Restaurant POS System Counter Preview
 */
export function RestaurantPosCounterFrame() {
  return (
    <div className="w-full h-full bg-[#FBF8F3] p-4 flex flex-col justify-between text-[#1A1715]">
      <div className="flex items-center justify-between pb-2.5 border-b border-[#1A1715]/8">
        <span className="text-[11px] font-semibold">Counter POS • Service Flow</span>
        <span className="px-2 py-0.5 rounded-full bg-[#1A1715] text-[#FBF8F3] text-[9px] font-medium">
          Dine-In
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2.5 my-auto py-3">
        <div className="col-span-7 grid grid-cols-2 gap-1.5">
          {["Margherita", "Truffle Fries", "Tiramisu", "Sparkling"].map((dish) => (
            <div
              key={dish}
              className="rounded-lg bg-white border border-[#1A1715]/8 p-2 text-[9.5px] font-medium"
            >
              <div className="h-4 w-full rounded bg-[#EFE1D5] mb-1.5" />
              <span className="truncate block">{dish}</span>
            </div>
          ))}
        </div>

        <div className="col-span-5 rounded-lg bg-white border border-[#1A1715]/8 p-2.5 flex flex-col justify-between">
          <div className="space-y-1 text-[9px]">
            <div className="font-semibold text-[#B34A24]">Kitchen Ticket #14</div>
            <div className="text-[#5C544D]">1× Margherita</div>
            <div className="text-[#5C544D]">2× Truffle Fries</div>
          </div>
          <div className="mt-2 py-1 rounded bg-[#C85A32] text-white text-center text-[9px] font-semibold">
            Print KOT
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-[#1A1715]/8 flex justify-between text-[9px] text-[#5C544D]">
        <span>Inventory Auto-Deplete</span>
        <span className="text-[#1A1715] font-medium">Shift Ready</span>
      </div>
    </div>
  );
}

/**
 * Selected Experience 02 — Business Directory Platform Browser Preview
 */
export function BusinessDirectoryFrame() {
  const listings = [
    { name: "Atelier Craft Studio", area: "Indiranagar • Design" },
    { name: "Roast & Grain Bakery", area: "Bandra • Hospitality" },
  ];

  return (
    <div className="w-full h-full bg-[#FBF8F3] p-4 flex flex-col justify-between text-[#1A1715]">
      <div className="rounded-lg bg-[#1A1715] text-[#FBF8F3] p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[9px] text-[#FBF8F3]/70">
          <span>Local Directory</span>
          <span className="text-[#D5A98C]">Category Search</span>
        </div>
        <div className="flex items-center gap-1.5 rounded bg-white px-2.5 py-1.5 text-[9.5px] text-[#5C544D]">
          <Search className="w-3 h-3 text-[#C85A32] shrink-0" />
          <span className="truncate">Search businesses, services, or city...</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 py-2">
        {["All", "Hospitality", "Studios", "Retail"].map((chip, idx) => (
          <span
            key={chip}
            className={`px-2 py-0.5 rounded-full text-[8.5px] font-medium ${
              idx === 0
                ? "bg-[#C85A32] text-white"
                : "bg-white border border-[#1A1715]/10 text-[#5C544D]"
            }`}
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="space-y-1.5">
        {listings.map((item) => (
          <div
            key={item.name}
            className="rounded-lg bg-white border border-[#1A1715]/8 px-2.5 py-2 flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-semibold truncate">{item.name}</div>
              <div className="flex items-center gap-1 text-[8.5px] text-[#5C544D]">
                <MapPin className="w-2.5 h-2.5 text-[#C85A32]" />
                <span>{item.area}</span>
              </div>
            </div>
            <span className="text-[8.5px] font-semibold text-[#B34A24] shrink-0">View</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Selected Experience 03 — Wedding Venue Website Editorial Preview
 */
export function WeddingVenueFrame() {
  return (
    <div className="w-full h-full bg-[#FBF8F3] p-4 flex flex-col justify-between text-[#1A1715]">
      <div className="flex items-center justify-between pb-2 border-b border-[#1A1715]/8">
        <span className="font-serif italic text-xs font-medium">Villa Solace Events</span>
        <span className="text-[8.5px] uppercase tracking-wider text-[#B34A24] font-semibold">
          Book Tour
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2.5 my-auto py-2">
        <div className="col-span-6 rounded-lg bg-[#EFE8DC] p-3 flex flex-col justify-center space-y-1.5">
          <span className="text-[8px] uppercase tracking-widest text-[#B34A24] font-semibold">
            Courtyard Estate
          </span>
          <div className="font-serif italic text-sm leading-tight">
            Celebrations shaped around open spaces.
          </div>
        </div>

        <div className="col-span-6 rounded-lg bg-[#DFD3C3] p-3 flex items-end justify-center">
          <div className="w-16 h-20 rounded-t-full bg-gradient-to-b from-[#C85A32] to-[#8C3B1E] opacity-85" />
        </div>
      </div>

      <div className="rounded-lg bg-white border border-[#1A1715]/8 px-2.5 py-2 flex items-center justify-between text-[9px]">
        <span className="inline-flex items-center gap-1.5 text-[#5C544D]">
          <Calendar className="w-3 h-3 text-[#C85A32]" />
          <span>Up to 250 Guests • Private Courtyard</span>
        </span>
        <span className="font-semibold text-[#B34A24]">Check Date</span>
      </div>
    </div>
  );
}
