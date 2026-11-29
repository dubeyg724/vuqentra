"use client";

import React from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wifi,
} from "lucide-react";

export function MobileMockup() {
  return (
    <div className="w-[260px] sm:w-[280px] bg-[#302B27] p-2.5 rounded-[36px] shadow-[0_25px_50px_-12px_rgba(48,43,39,0.35)] border-2 border-[#302B27]/20 select-none">
      {/* Screen Container */}
      <div className="bg-[#F5F0E8] rounded-[28px] overflow-hidden border border-[#302B27]/10 text-[#302B27] flex flex-col">
        {/* Phone Top Bezel / Status Bar */}
        <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-[#302B27]/80">
          <span>09:41</span>
          {/* Dynamic Island */}
          <div className="w-16 h-3.5 bg-[#302B27] rounded-full mx-auto" />
          <div className="flex items-center gap-1.5 text-[10px]">
            <Wifi className="w-3 h-3" />
            <div className="w-4 h-2 border border-[#302B27] rounded-[2px] p-[1px] flex items-center">
              <div className="w-full h-full bg-[#B96545] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Screen Body */}
        <div className="p-3.5 space-y-3">
          {/* Mobile App Header */}
          <div className="flex items-center justify-between pb-2 border-b border-[#302B27]/8">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#B96545] text-[#FFFFFF] flex items-center justify-center font-serif font-bold text-xs">
                VQ
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B96545]">
                  Executive Ops
                </div>
                <div className="text-xs font-serif font-medium text-[#302B27]">
                  Vuqentra Pulse
                </div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#B96545] animate-pulse" />
          </div>

          {/* KPI Widget */}
          <div className="p-3 rounded-xl bg-white border border-[#302B27]/8 shadow-sm">
            <div className="flex items-center justify-between text-[10px] text-[#71645A] mb-1">
              <span className="uppercase tracking-wider font-semibold">Sprint Velocity</span>
              <span className="flex items-center text-[#B96545] font-bold">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +14.2%
              </span>
            </div>
            <div className="text-xl font-serif font-medium text-[#302B27]">
              98.4 <span className="text-[10px] font-sans text-[#71645A]">pts</span>
            </div>
            <div className="mt-2 w-full bg-[#E8DCCB] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#B96545] h-full w-[84%] rounded-full" />
            </div>
          </div>

          {/* Live Deployment Card */}
          <div className="p-2.5 rounded-xl bg-[#E8DCCB]/60 border border-[#302B27]/6 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold text-[#B96545] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Deployed to Global Edge
              </span>
              <span className="text-[9px] text-[#71645A] font-mono">2m ago</span>
            </div>
            <div className="text-[11px] font-medium text-[#302B27] truncate">
              Release v4.12.0 • 0 downtime
            </div>
          </div>

          {/* Quick Security Status */}
          <div className="p-2.5 rounded-xl bg-white border border-[#302B27]/8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B96545]" />
              <div className="text-[10px]">
                <div className="font-medium text-[#302B27]">Security Mesh</div>
                <div className="text-[9px] text-[#71645A]">Zero vulnerabilities</div>
              </div>
            </div>
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#D5A98C]/25 text-[#873F30] rounded">
              PASS
            </span>
          </div>
        </div>

        {/* Mobile Navigation Dock */}
        <div className="mt-auto px-4 py-2.5 bg-white border-t border-[#302B27]/8 flex items-center justify-around text-[#71645A]">
          <Activity className="w-3.5 h-3.5 text-[#B96545]" />
          <Layers className="w-3.5 h-3.5" />
          <Clock className="w-3.5 h-3.5" />
          <Smartphone className="w-3.5 h-3.5" />
        </div>

        {/* Bottom Home Indicator */}
        <div className="py-1.5 flex justify-center bg-white">
          <div className="w-20 h-1 bg-[#302B27]/30 rounded-full" />
        </div>
      </div>
    </div>
  );
}
