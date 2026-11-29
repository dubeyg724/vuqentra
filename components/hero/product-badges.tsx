"use client";

import React from "react";
import { Layers, Sparkles, UtensilsCrossed } from "lucide-react";

export function FloatingPosBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_12px_28px_-6px_rgba(48,43,39,0.1)] text-xs text-[#302B27] select-none ${className}`}
    >
      <div className="w-7 h-7 rounded-lg bg-[#B96545] text-[#FFFFFF] flex items-center justify-center">
        <UtensilsCrossed className="w-3.5 h-3.5 text-[#D5A98C]" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
          POS &amp; Integrations
        </div>
        <div className="text-xs font-medium text-[#302B27]">
          POS Terminal • Integrations Ready
        </div>
      </div>
    </div>
  );
}

export function FloatingArchitectureBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_12px_28px_-6px_rgba(48,43,39,0.1)] text-xs text-[#302B27] select-none ${className}`}
    >
      <div className="w-7 h-7 rounded-lg bg-[#D5A98C]/30 text-[#873F30] flex items-center justify-center font-bold">
        <Layers className="w-3.5 h-3.5" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
          SaaS Engineering
        </div>
        <div className="text-xs font-medium text-[#302B27]">
          Multi-Tenant Architecture
        </div>
      </div>
    </div>
  );
}

export function FloatingPillBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B96545] text-[#FFFFFF] shadow-[0_10px_25px_-5px_rgba(185,101,69,0.35)] text-xs select-none ${className}`}
    >
      <Sparkles className="w-3.5 h-3.5 text-[#D5A98C]" />
      <span className="text-[11px] font-medium tracking-wide">
        End-to-End Product Delivery
      </span>
    </div>
  );
}
