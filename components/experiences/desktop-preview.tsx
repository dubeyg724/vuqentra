"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Activity,
  BarChart3,
  Calendar,
  CheckCircle2,
  CreditCard,
  Server,
  ShieldCheck,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react";

/**
 * 01 — SaaS Platforms Desktop Interface Preview
 * Sidebar, business analytics, summary cards, revenue chart, activity feed, user profile.
 */
export function SaasDesktopView() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl overflow-hidden flex flex-col text-xs text-[#221E1B] select-none">
      {/* Browser Chrome Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF6F0] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C46849]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#EBE3D7]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#EBE3D7]" />
          <span className="ml-2 font-mono text-[10px] text-[#736B63] hidden sm:inline">
            cloud.vuqentra.internal/clusters/alpha/telemetry
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-[#EBE3D7] text-[#221E1B] text-[10px] font-mono font-medium">
            Tenant: Cluster-Alpha (Isolated)
          </span>
          <span className="w-2 h-2 rounded-full bg-[#C46849] animate-pulse" />
        </div>
      </div>

      {/* Main App Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <div className="w-40 sm:w-48 bg-[#FAF6F0] border-r border-[#221E1B]/8 p-3 flex flex-col justify-between hidden sm:flex">
          <div className="space-y-4">
            {/* Workspace Brand / Selector */}
            <div className="flex items-center gap-2 px-2 py-1.5 rounded-xl bg-white border border-[#221E1B]/8 shadow-xs">
              <div className="w-6 h-6 rounded-lg bg-[#C46849] text-white flex items-center justify-center font-serif font-bold text-xs">
                V
              </div>
              <div className="truncate">
                <div className="font-serif font-medium text-[11px] text-[#221E1B] leading-none">
                  Nexus Cloud
                </div>
                <div className="text-[9px] font-mono text-[#736B63] mt-0.5">Enterprise Plan</div>
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="space-y-1">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#C46849] text-white font-medium text-[11px] shadow-xs">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Overview</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] hover:bg-white text-[11px] transition-colors">
                <Server className="w-3.5 h-3.5 text-[#C46849]" />
                <span>Tenants &amp; DBs</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] hover:bg-white text-[11px] transition-colors">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Billing &amp; MRR</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] hover:bg-white text-[11px] transition-colors">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Roles &amp; SSO</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#736B63] hover:text-[#221E1B] hover:bg-white text-[11px] transition-colors">
                <Activity className="w-3.5 h-3.5" />
                <span>Audit Stream</span>
              </div>
            </nav>
          </div>

          {/* User Profile */}
          <div className="pt-3 border-t border-[#221E1B]/8 flex items-center gap-2 px-1">
            <div className="w-7 h-7 rounded-full bg-[#EBE3D7] border border-[#221E1B]/15 flex items-center justify-center font-serif text-[10px] font-bold text-[#221E1B]">
              AD
            </div>
            <div className="truncate">
              <div className="font-medium text-[10px] text-[#221E1B]">Admin Operator</div>
              <div className="text-[8px] font-mono text-[#C46849]">Root Access</div>
            </div>
          </div>
        </div>

        {/* Central Workspace Canvas */}
        <div className="flex-1 bg-white p-4 sm:p-5 space-y-4 overflow-y-auto">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
              <div className="text-[10px] text-[#736B63] font-mono">Monthly Run Rate</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
                $148,200
              </div>
              <div className="text-[10px] text-[#C46849] font-mono mt-0.5">+19.4% MoM</div>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
              <div className="text-[10px] text-[#736B63] font-mono">Active Workspaces</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
                4,180
              </div>
              <div className="text-[10px] text-[#736B63] font-mono mt-0.5">Across 8 Regions</div>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
              <div className="text-[10px] text-[#736B63] font-mono">P99 Query Latency</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#C46849] mt-0.5">
                11.4 ms
              </div>
              <div className="text-[10px] text-[#736B63] font-mono mt-0.5">Redis Cached</div>
            </div>

            <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
              <div className="text-[10px] text-[#736B63] font-mono">Uptime SLA</div>
              <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
                99.99%
              </div>
              <div className="text-[10px] text-[#C46849] font-mono mt-0.5">Zero Degradation</div>
            </div>
          </div>

          {/* Revenue Chart Simulation + Live Activity Stream */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            {/* Revenue Velocity Chart (7 cols) */}
            <div className="md:col-span-7 p-3.5 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-serif font-medium text-xs text-[#221E1B]">
                    Subscription Revenue Velocity
                  </div>
                  <div className="text-[9px] text-[#736B63] font-mono">
                    Dynamic Stripe Tier Metering
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-white border border-[#221E1B]/8 font-mono text-[9px] text-[#C46849]">
                  Live Ingestion
                </span>
              </div>

              {/* Animated Elegant Chart Bars */}
              <div className="flex items-end gap-2 h-20 pt-2">
                {[
                  { height: "35%", color: "bg-[#EBE3D7]" },
                  { height: "48%", color: "bg-[#EBE3D7]" },
                  { height: "60%", color: "bg-[#D5A98C]" },
                  { height: "72%", color: "bg-[#D5A98C]" },
                  { height: "85%", color: "bg-[#C46849]" },
                  { height: "94%", color: "bg-[#C46849]" },
                  { height: "100%", color: "bg-[#873F30]" },
                ].map((bar, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    style={{ height: bar.height, transformOrigin: "bottom" }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`flex-1 ${bar.color} rounded-t-sm`}
                  />
                ))}
              </div>

              <div className="flex justify-between text-[8px] font-mono text-[#736B63] pt-1 border-t border-[#221E1B]/6">
                <span>Nov 01</span>
                <span>Nov 07</span>
                <span>Nov 14</span>
                <span>Nov 21</span>
                <span>Today</span>
              </div>
            </div>

            {/* Real-time Activity Stream (5 cols) */}
            <div className="md:col-span-5 p-3.5 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-serif font-medium text-xs text-[#221E1B]">
                  Live Activity Feed
                </div>
                <span className="text-[9px] font-mono text-[#736B63]">WebSocket: 12ms</span>
              </div>

              <div className="space-y-1.5 text-[10px]">
                <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/6 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
                    <span className="truncate">Tenant #4180 Provisioned</span>
                  </div>
                  <span className="text-[8px] font-mono text-[#736B63]">Just now</span>
                </div>

                <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/6 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EBE3D7]" />
                    <span className="truncate">Stripe Invoice #INV-891 Settled</span>
                  </div>
                  <span className="text-[8px] font-mono text-[#736B63]">2m ago</span>
                </div>

                <div className="p-1.5 rounded-lg bg-white border border-[#221E1B]/6 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#873F30]" />
                    <span className="truncate">Auto-Scale: Cluster Alpha Node +2</span>
                  </div>
                  <span className="text-[8px] font-mono text-[#736B63]">5m ago</span>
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
 * 02 — POS & Business Systems Desktop / Terminal Interface Preview
 * Product categories, product grid, billing panel, cart summary, payment selection.
 */
export function PosDesktopView() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl overflow-hidden flex flex-col text-xs text-[#221E1B] select-none">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#873F30] text-white text-[11px]">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-3.5 h-3.5 text-[#D5A98C]" />
          <span className="font-serif font-medium">Storefront POS Terminal &bull; Station 01</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-white/15">Table 14 Active</span>
          <span className="px-2 py-0.5 rounded bg-[#D5A98C] text-[#873F30] font-semibold">
            Offline Cache Ready
          </span>
        </div>
      </div>

      {/* POS Workstation Canvas */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side: Product Categories & Item Grid */}
        <div className="flex-1 p-3.5 sm:p-4 space-y-3 bg-[#FAF6F0] overflow-y-auto">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {["Mains", "Sides & Starters", "Beverages", "Desserts", "Daily Specials"].map(
              (cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3 py-1.5 rounded-lg font-mono text-[10px] tracking-wider uppercase transition-colors shrink-0 ${
                    idx === 0
                      ? "bg-[#C46849] text-white font-semibold"
                      : "bg-white text-[#736B63] hover:text-[#221E1B] border border-[#221E1B]/8"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { name: "Truffle Tagliatelle", price: "$28.00", category: "Handmade Pasta" },
              { name: "Pan-Seared Salmon", price: "$34.00", category: "Wild Caught" },
              { name: "Wagyu Ribeye Steak", price: "$46.00", category: "Grain Fed" },
              { name: "Burrata & Heirloom", price: "$18.00", category: "Fresh Daily" },
              { name: "Artisan Hibiscus Tonic", price: "$8.50", category: "Zero Proof" },
              { name: "Espresso Tiramisu", price: "$12.00", category: "House Recipe" },
            ].map((prod) => (
              <div
                key={prod.name}
                className="p-2.5 rounded-xl bg-white border border-[#221E1B]/10 hover:border-[#C46849] transition-all cursor-pointer shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="text-[9px] font-mono text-[#736B63]">{prod.category}</div>
                  <div className="font-serif font-medium text-xs text-[#221E1B] mt-0.5 leading-tight">
                    {prod.name}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#221E1B]/6">
                  <span className="font-mono text-xs font-semibold text-[#C46849]">
                    {prod.price}
                  </span>
                  <span className="w-5 h-5 rounded-md bg-[#FAF6F0] flex items-center justify-center text-[10px] text-[#221E1B]">
                    +
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Billing Panel, Cart Summary & Payment Selection */}
        <div className="w-64 sm:w-72 bg-white border-l border-[#221E1B]/8 p-3.5 sm:p-4 flex flex-col justify-between">
          <div className="space-y-3">
            {/* Ticket Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#221E1B]/8">
              <div>
                <div className="font-serif font-semibold text-xs text-[#221E1B]">
                  Order #284 &bull; Table 14
                </div>
                <div className="text-[9px] font-mono text-[#736B63]">Server: Sarah M. &bull; 3 Covers</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#FAF6F0] border border-[#221E1B]/8 font-mono text-[9px]">
                Kitchen Active
              </span>
            </div>

            {/* Cart Items List */}
            <div className="space-y-1.5 text-[11px] max-h-36 overflow-y-auto">
              <div className="flex items-center justify-between py-1 border-b border-[#221E1B]/4">
                <div>
                  <span className="font-medium text-[#221E1B]">2x Truffle Tagliatelle</span>
                  <div className="text-[8px] text-[#736B63]">Extra Parmesan</div>
                </div>
                <span className="font-mono text-[#221E1B]">$56.00</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#221E1B]/4">
                <div>
                  <span className="font-medium text-[#221E1B]">1x Pan-Seared Salmon</span>
                  <div className="text-[8px] text-[#736B63]">Medium Well</div>
                </div>
                <span className="font-mono text-[#221E1B]">$34.00</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#221E1B]/4">
                <div>
                  <span className="font-medium text-[#221E1B]">2x Artisan Tonic</span>
                </div>
                <span className="font-mono text-[#221E1B]">$17.00</span>
              </div>
            </div>

            {/* Totals Summary */}
            <div className="pt-2 border-t border-[#221E1B]/8 space-y-1 text-[10px]">
              <div className="flex justify-between text-[#736B63]">
                <span>Subtotal</span>
                <span className="font-mono">$107.00</span>
              </div>
              <div className="flex justify-between text-[#736B63]">
                <span>Sales Tax (8%)</span>
                <span className="font-mono">$8.56</span>
              </div>
              <div className="flex justify-between font-serif font-medium text-sm text-[#221E1B] pt-1 border-t border-[#221E1B]/6">
                <span>Total Due</span>
                <span className="font-mono text-[#C46849] font-semibold">$115.56</span>
              </div>
            </div>
          </div>

          {/* Payment Selection & Tender Action */}
          <div className="pt-3 border-t border-[#221E1B]/8 space-y-2">
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-mono">
              <div className="p-1.5 rounded-lg bg-[#C46849] text-white font-medium">NFC Tap</div>
              <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#221E1B]/10">Card Chip</div>
              <div className="p-1.5 rounded-lg bg-[#FAF6F0] border border-[#221E1B]/10">Split Cash</div>
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-xl bg-[#C46849] hover:bg-[#873F30] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm"
            >
              Tender $115.56 &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 03 — Mobile Applications Command Center Desktop Companion Preview
 * Application release manager, push notification broadcaster, device telemetry, live sessions.
 */
export function MobileDesktopView() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl overflow-hidden flex flex-col text-xs text-[#221E1B] select-none">
      {/* Chrome Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF6F0] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <Smartphone className="w-3.5 h-3.5 text-[#C46849]" />
          <span className="font-serif font-medium text-[#221E1B]">
            Mobile App Command Center &bull; Production v3.8.2
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-full bg-[#C46849]/15 text-[#C46849] font-medium">
            120 FPS Fluid Gestures
          </span>
        </div>
      </div>

      {/* Main Command Console */}
      <div className="p-4 sm:p-5 space-y-4 flex-1 bg-white overflow-y-auto">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Daily Active Users</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              184,900
            </div>
            <div className="text-[10px] text-[#C46849] font-mono mt-0.5">+14% Growth</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">App Store Rating</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              4.92 / 5.0
            </div>
            <div className="text-[10px] text-[#736B63] font-mono mt-0.5">24k Reviews</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Crash-Free Rate</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#C46849] mt-0.5">
              99.96%
            </div>
            <div className="text-[10px] text-[#736B63] font-mono mt-0.5">Production SLA</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Push Open Rate</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              34.8%
            </div>
            <div className="text-[10px] text-[#C46849] font-mono mt-0.5">Interactive Triggers</div>
          </div>
        </div>

        {/* Push Notification Broadcaster & Version Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Push Broadcast Panel (7 cols) */}
          <div className="md:col-span-7 p-3.5 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
            <div className="flex items-center justify-between">
              <div className="font-serif font-medium text-xs text-[#221E1B]">
                Interactive Push Dispatcher
              </div>
              <span className="text-[9px] font-mono text-[#C46849]">APNs &bull; FCM Active</span>
            </div>

            <div className="p-2.5 rounded-lg bg-white border border-[#221E1B]/8 space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-medium text-[#221E1B]">Campaign: Resident Keyless Invite</span>
                <span className="px-1.5 py-0.5 rounded bg-[#FAF6F0] font-mono text-[9px]">Target: All Active</span>
              </div>
              <div className="text-[9px] text-[#736B63]">
                &quot;Your digital building access pass has been provisioned. Tap to unlock.&quot;
              </div>
            </div>

            <div className="flex gap-2 pt-1 text-[10px] font-mono">
              <div className="px-3 py-1 rounded-lg bg-[#C46849] text-white">Broadcast Now</div>
              <div className="px-3 py-1 rounded-lg bg-white border border-[#221E1B]/10 text-[#221E1B]">Schedule Queue</div>
            </div>
          </div>

          {/* Device Telemetry Breakdown (5 cols) */}
          <div className="md:col-span-5 p-3.5 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
            <div className="font-serif font-medium text-xs text-[#221E1B]">
              Platform Distribution
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div>
                <div className="flex justify-between text-[9px] font-mono">
                  <span>iOS (Native Swift / Metal)</span>
                  <span className="font-bold">64%</span>
                </div>
                <div className="w-full bg-[#EBE3D7] h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#C46849] h-full rounded-full w-[64%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[9px] font-mono">
                  <span>Android (Kotlin / Vulkan)</span>
                  <span className="font-bold">36%</span>
                </div>
                <div className="w-full bg-[#EBE3D7] h-1.5 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#873F30] h-full rounded-full w-[36%]" />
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
 * 04 — Business Management Tools Desktop Interface Preview
 * Tasks kanban, calendar timeline, team overview, workflow status, business reporting.
 */
export function OperationsDesktopView() {
  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-2xl overflow-hidden flex flex-col text-xs text-[#221E1B] select-none">
      {/* Window Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF6F0] border-b border-[#221E1B]/8 text-[11px]">
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-[#C46849]" />
          <span className="font-serif font-medium text-[#221E1B]">
            Enterprise Operations Orchestration Console
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-full bg-[#EBE3D7] text-[#221E1B]">
            Xero &bull; BullMQ Synced
          </span>
        </div>
      </div>

      {/* Main Operations Canvas */}
      <div className="p-4 sm:p-5 space-y-4 flex-1 bg-white overflow-y-auto">
        {/* Top Workflow Status & Team Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Queued Workflows</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              1,420
            </div>
            <div className="text-[10px] text-[#C46849] font-mono mt-0.5">0 Failed</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Team Utilization</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              94.2%
            </div>
            <div className="text-[10px] text-[#736B63] font-mono mt-0.5">32 Engineers Assigned</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">Payroll Auto-Sync</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#C46849] mt-0.5">
              Validated
            </div>
            <div className="text-[10px] text-[#736B63] font-mono mt-0.5">1-Click Export</div>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8">
            <div className="text-[10px] text-[#736B63] font-mono">SLA Adherence</div>
            <div className="text-base sm:text-lg font-serif font-medium text-[#221E1B] mt-0.5">
              99.8%
            </div>
            <div className="text-[10px] text-[#C46849] font-mono mt-0.5">Across All Lanes</div>
          </div>
        </div>

        {/* Task Kanban Columns + Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Column 1: Ingestion */}
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#736B63] pb-1 border-b border-[#221E1B]/6">
              <span>Task Ingestion (3)</span>
              <span className="text-[#C46849] font-bold">Auto</span>
            </div>
            <div className="p-2 rounded-lg bg-white border border-[#221E1B]/6 shadow-2xs">
              <div className="font-serif font-medium text-xs text-[#221E1B]">Automated Invoicing</div>
              <div className="text-[9px] text-[#736B63] mt-0.5">Batch parsing #X-408</div>
            </div>
            <div className="p-2 rounded-lg bg-white border border-[#221E1B]/6 shadow-2xs">
              <div className="font-serif font-medium text-xs text-[#221E1B]">Contractor Verification</div>
              <div className="text-[9px] text-[#736B63] mt-0.5">Compliance check</div>
            </div>
          </div>

          {/* Column 2: In Review */}
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#736B63] pb-1 border-b border-[#221E1B]/6">
              <span>Review &amp; Schedule (2)</span>
              <span>Pending</span>
            </div>
            <div className="p-2 rounded-lg bg-white border border-[#221E1B]/6 shadow-2xs">
              <div className="font-serif font-medium text-xs text-[#221E1B]">Suite A Dolby Session</div>
              <div className="text-[9px] text-[#C46849] mt-0.5">09:00 - 13:00 Assigned</div>
            </div>
          </div>

          {/* Column 3: Fulfilled */}
          <div className="p-3 rounded-xl bg-[#FAF6F0] border border-[#221E1B]/8 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#736B63] pb-1 border-b border-[#221E1B]/6">
              <span>Dispatched (12)</span>
              <span className="text-[#C46849]">Success</span>
            </div>
            <div className="p-2 rounded-lg bg-[#EBE3D7]/50 border border-[#221E1B]/10 shadow-2xs">
              <div className="font-serif font-medium text-xs text-[#221E1B] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C46849]" />
                <span>Field Maintenance Shift</span>
              </div>
              <div className="text-[9px] text-[#736B63] mt-0.5">Report uploaded &bull; 0 issues</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Main Dynamic Switcher for Desktop View
 */
export function DynamicDesktopPreview({ categoryId }: { categoryId: string }) {
  switch (categoryId) {
    case "saas-platforms":
      return <SaasDesktopView />;
    case "pos-business-systems":
      return <PosDesktopView />;
    case "mobile-applications":
      return <MobileDesktopView />;
    case "business-management-tools":
      return <OperationsDesktopView />;
    default:
      return <SaasDesktopView />;
  }
}
