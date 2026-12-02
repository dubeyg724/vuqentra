"use client";

import React from "react";
import { ChevronRight, LayoutGrid, CalendarDays, Users, BedDouble, Search } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "@/components/ui/reveal";

/**
 * 01 — Stayora hospitality dashboard preview matching the warm calm editorial UI.
 */
export function StayoraMockup() {
  const shouldReduceMotion = useReducedMotion();
  const rows = [
    { initials: "EA", name: "Elena Adams", meta: "Garden suite", status: "Arriving" },
    { initials: "JM", name: "James Miller", meta: "Room 204", status: "In house" },
    { initials: "SK", name: "Sara Khan", meta: "Terrace suite", status: "Confirmed" },
    { initials: "DL", name: "David Lin", meta: "Loft 102", status: "Departing" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      className="w-full bg-white border-t border-l border-[#1A1715]/10 shadow-[0_20px_50px_-18px_rgba(26,23,21,0.18)] overflow-hidden text-[#1A1715]"
    >
      {/* Top App Bar */}
      <div className="px-4 sm:px-5 py-3 bg-white border-b border-[#1A1715]/8 flex items-center gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-6 h-6 rounded-md bg-[#2A5342] text-white text-[11px] font-semibold flex items-center justify-center">
            B
          </span>
          <span className="text-xs font-semibold tracking-tight">BookItStays</span>
        </div>

        <div className="flex-1 max-w-md flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#FBF8F3] border border-[#1A1715]/10 text-[11px] text-[#5C544D]/70">
          <Search className="w-3 h-3 shrink-0" />
          <span className="truncate">Search reservations...</span>
        </div>
      </div>

      {/* App Shell */}
      <div className="grid grid-cols-12 min-h-[340px] sm:min-h-[440px] lg:min-h-[480px]">
        {/* Sidebar */}
        <aside className="hidden sm:block col-span-3 border-r border-[#1A1715]/8 p-4 space-y-1.5 bg-[#FDFBF8]">
          <div className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#5C544D]">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Overview</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded bg-[#E9EFEA] text-[#2A5342] text-xs font-medium">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Reservations</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#5C544D]">
            <Users className="w-3.5 h-3.5" />
            <span>Guests</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded text-xs text-[#5C544D]">
            <BedDouble className="w-3.5 h-3.5" />
            <span>Rooms</span>
          </div>
        </aside>

        {/* Main Content */}
        <div className="col-span-12 sm:col-span-9 p-5 sm:p-7 bg-[#FCFBF8] space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] text-[#5C544D]">Reservations</div>
              <div className="text-lg sm:text-xl font-medium tracking-tight">
                Today&rsquo;s stays
              </div>
            </div>
            <span className="px-3.5 py-2 rounded bg-[#2A5342] text-white text-[11px] font-medium whitespace-nowrap">
              + New booking
            </span>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white border border-[#1A1715]/10 px-3.5 py-3 flex items-end justify-between">
              <div>
                <div className="text-[11px] text-[#5C544D]">Arriving</div>
                <div className="text-[10px] text-[#5C544D]/70 mt-1">Today</div>
              </div>
              <div className="text-xl sm:text-2xl font-medium leading-none">08</div>
            </div>
            <div className="bg-white border border-[#1A1715]/10 px-3.5 py-3 flex items-end justify-between">
              <div>
                <div className="text-[11px] text-[#5C544D]">In house</div>
                <div className="text-[10px] text-[#5C544D]/70 mt-1">76% occupied</div>
              </div>
              <div className="text-xl sm:text-2xl font-medium leading-none">24</div>
            </div>
            <div className="bg-white border border-[#1A1715]/10 px-3.5 py-3 flex items-end justify-between">
              <div>
                <div className="text-[11px] text-[#5C544D]">Departing</div>
                <div className="text-[10px] text-[#5C544D]/70 mt-1">By 11:00</div>
              </div>
              <div className="text-xl sm:text-2xl font-medium leading-none">05</div>
            </div>
          </div>

          {/* Guest List */}
          <div className="bg-white border border-[#1A1715]/10 divide-y divide-[#1A1715]/8">
            {rows.map((row, idx) => (
              <motion.div
                key={row.name}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="px-4 py-3 flex items-center justify-between gap-2 transition-colors hover:bg-[#FCFBF8]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#EFE7DA] text-[10px] font-medium text-[#1A1715] flex items-center justify-center shrink-0">
                    {row.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{row.name}</div>
                    <div className="text-[10px] text-[#5C544D] truncate">{row.meta}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E9EFEA] text-[#2A5342] text-[10px] font-medium shrink-0">
                  {row.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * 02 — CrewTaskFlow Kanban workspace preview.
 */
export function CrewTaskFlowMockup() {
  const columns = [
    {
      label: "TO DO",
      count: 2,
      dot: "bg-[#1A1715]/35",
      cards: [
        { title: "Research competitor flows", tag: "Research", owner: "AM" },
        { title: "Copy for onboarding", tag: "Product", owner: "JD" },
      ],
    },
    {
      label: "IN PROGRESS",
      count: 2,
      dot: "bg-[#C85A32]",
      cards: [
        { title: "Build component library", tag: "Design", owner: "BM" },
        { title: "Connect analytics", tag: "Product", owner: "JD" },
      ],
    },
    {
      label: "COMPLETE",
      count: 2,
      dot: "bg-[#2A5342]",
      cards: [
        { title: "Map user journey", tag: "Design", owner: "AM" },
        { title: "Approve visual direction", tag: "Strategy", owner: "JD" },
      ],
    },
  ];

  return (
    <div className="w-full -rotate-[1.2deg] transition-transform duration-500 ease-out group-hover:rotate-0 bg-[#FCFBF8] border border-[#1A1715]/10 shadow-[0_24px_48px_-16px_rgba(26,23,21,0.18)] p-5 sm:p-6 text-[#1A1715]">
      {/* Window Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#1A1715]/8">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded bg-[#2A5342] text-white text-[10px] font-semibold flex items-center justify-center">
            CT
          </span>
          <span className="text-xs font-semibold">CrewTaskFlow</span>
        </div>
        <span className="text-xs text-[#5C544D]" aria-hidden="true">
          &bull;&bull;&bull;
        </span>
      </div>

      {/* Board Title & Team Avatars */}
      <div className="flex items-center justify-between py-3.5">
        <div className="text-sm font-medium">Product launch</div>
        <div className="flex items-center -space-x-1.5">
          <span className="w-6 h-6 rounded-full bg-[#DFB99B] border border-white" />
          <span className="w-6 h-6 rounded-full bg-[#C89D7C] border border-white" />
          <span className="w-6 h-6 rounded-full bg-[#E8D5C4] border border-white" />
          <span className="pl-2.5 text-[11px] font-semibold text-[#1A1715]">+4</span>
        </div>
      </div>

      {/* 3-Column Kanban */}
      <div className="grid grid-cols-3 gap-2.5">
        {columns.map((col) => (
          <div key={col.label} className="space-y-2">
            <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-semibold tracking-wider text-[#5C544D]">
              <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
              <span className="truncate">{col.label}</span>
              <span className="opacity-60">{col.count}</span>
            </div>

            <div className="space-y-2">
              {col.cards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white border border-[#1A1715]/8 p-2.5 space-y-2.5"
                >
                  <div className="text-[10px] sm:text-[11px] font-medium leading-snug line-clamp-2">
                    {card.title}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-[#5C544D]">{card.tag}</span>
                    <span className="w-5 h-5 rounded-full bg-[#EFE7DA] text-[8px] font-semibold flex items-center justify-center">
                      {card.owner}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 03 — MyPOS point-of-sale register preview.
 */
export function MyPosMockup() {
  const catalog = [
    { name: "Oat latte", price: "$4.50", swatch: "bg-[#DFC8AE]" },
    { name: "Matcha", price: "$5.50", swatch: "bg-[#C7D3C7]" },
    { name: "Iced tea", price: "$3.80", swatch: "bg-[#E2BEB2]" },
    { name: "Flat white", price: "$4.00", swatch: "bg-[#D5BFB2]" },
    { name: "Croissant", price: "$3.50", swatch: "bg-[#E6D6B5]" },
    { name: "Brownie", price: "$4.20", swatch: "bg-[#CFC5C0]" },
  ];

  return (
    <div className="w-full rotate-[1.1deg] transition-transform duration-500 ease-out group-hover:rotate-0 bg-[#FCFBF8] border border-[#1A1715]/10 shadow-[0_24px_48px_-16px_rgba(26,23,21,0.18)] overflow-hidden text-[#1A1715]">
      {/* Top Bar */}
      <div className="px-4 sm:px-5 py-3 bg-white border-b border-[#1A1715]/8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded bg-[#2A5342] text-white text-[10px] font-semibold flex items-center justify-center">
            M
          </span>
          <span className="text-xs font-semibold">MyPOS</span>
        </div>
        <span className="text-[10px] text-[#5C544D]">#1K</span>
      </div>

      {/* Split Catalog + Order Ticket */}
      <div className="grid grid-cols-12">
        <div className="col-span-8 p-4 sm:p-5 space-y-3.5 border-r border-[#1A1715]/8">
          <div>
            <div className="text-xs font-semibold">Good morning, Alex</div>
            <div className="text-[10px] text-[#5C544D]">What are we selling today?</div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {catalog.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-[#1A1715]/8 p-2 space-y-1.5"
              >
                <div className={`h-8 sm:h-10 w-full ${item.swatch}`} />
                <div className="flex items-center justify-between text-[9px] sm:text-[10px]">
                  <span className="font-medium truncate">{item.name}</span>
                  <span className="text-[#5C544D]">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Ticket */}
        <div className="col-span-4 bg-white p-3.5 sm:p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <div className="text-[11px] font-semibold">Current order</div>
              <div className="text-[9px] text-[#5C544D]">Table 04</div>
            </div>

            <div className="space-y-2 text-[10px] pt-1.5 border-t border-[#1A1715]/8">
              <div className="flex justify-between gap-1">
                <span className="truncate">2× Oat latte</span>
                <span className="font-medium">$9.00</span>
              </div>
              <div className="flex justify-between gap-1">
                <span className="truncate">1× Croissant</span>
                <span className="font-medium">$3.50</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#1A1715]/8 mt-5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#5C544D]">Total</span>
              <span className="font-semibold">$12.50</span>
            </div>
            <div className="w-full py-2 rounded bg-[#C85A32] text-white text-center text-[10px] font-semibold">
              Charge $12.50
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 04 — Squadora mobile app preview matching the dark espresso card.
 */
export function SquadoraMobileMockup() {
  const shouldReduceMotion = useReducedMotion();
  const schedule = [
    { day: "18", month: "JUN", title: "Strength session", time: "Wednesday · 18:30" },
    { day: "19", month: "JUN", title: "Weekly review", time: "Friday · 10:00" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      className="relative mx-auto w-[270px] sm:w-[306px] -rotate-[2.5deg] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:-translate-y-1.5"
    >
      <div className="rounded-[38px] bg-[#0F0E0C] p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.7)] border border-white/15">
        <div className="rounded-[28px] bg-[#FBF8F3] overflow-hidden p-4 sm:p-5 space-y-4 text-[#1A1715]">
          {/* Status + Dynamic Island */}
          <div className="flex items-center justify-between text-[9px] font-semibold px-1">
            <span>9:41</span>
            <span className="w-16 h-3.5 rounded-full bg-[#11100E]" aria-hidden="true" />
            <span className="text-[#5C544D]">&bull;&bull;&bull;</span>
          </div>

          <div className="text-center text-[10px] font-semibold text-[#5C544D]">Squadora</div>

          {/* Greeting */}
          <div className="space-y-0.5">
            <div className="text-[8px] uppercase tracking-[0.16em] text-[#5C544D]">
              Monday, 16 June
            </div>
            <div className="text-base font-medium tracking-tight">Good morning, Maya</div>
          </div>

          {/* Terracotta Highlight Card */}
          <div className="bg-[#C85A32] text-white p-3.5 space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.16em] text-white/75">
                <span>Next Session</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live
                </span>
              </div>
              <div className="text-sm font-medium">Team conditioning</div>
              <div className="text-[9px] text-white/85">Today · 18:00</div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex -space-x-1.5">
                <span className="w-4 h-4 rounded-full bg-[#E8C8B4] border border-[#C85A32]" />
                <span className="w-4 h-4 rounded-full bg-[#F3DFD1] border border-[#C85A32]" />
                <span className="w-4 h-4 rounded-full bg-[#D9A78C] border border-[#C85A32]" />
              </div>
              <span className="text-[9px] text-white/85">+11 going</span>
            </div>
          </div>

          {/* Schedule List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[9px]">
              <span className="font-semibold">This week</span>
              <span className="text-[#C85A32] font-medium">View all</span>
            </div>

            <div className="space-y-1.5">
              {schedule.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#1A1715]/8 px-2.5 py-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="text-center leading-none shrink-0">
                      <div className="text-[11px] font-semibold">{item.day}</div>
                      <div className="text-[7px] text-[#5C544D] mt-0.5">{item.month}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-medium truncate">{item.title}</div>
                      <div className="text-[8px] text-[#5C544D] truncate">{item.time}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-3 h-3 text-[#5C544D]/60 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
