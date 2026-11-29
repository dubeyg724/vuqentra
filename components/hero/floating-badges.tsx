"use client";

import React from "react";
import { ShieldCheck, Sparkles, Terminal } from "lucide-react";

export function FloatingCodeCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-[#FFFFFF]/95 backdrop-blur-md p-3.5 rounded-xl border border-[#302B27]/12 shadow-[0_15px_30px_-8px_rgba(48,43,39,0.12)] font-mono text-[11px] leading-relaxed text-[#302B27] select-none ${className}`}
    >
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#302B27]/8 text-[10px] text-[#71645A]">
        <span className="flex items-center gap-1.5 font-semibold text-[#B96545]">
          <Terminal className="w-3 h-3" />
          api/v4/pipeline.ts
        </span>
        <span className="text-[#873F30] font-bold">200 OK</span>
      </div>
      <div className="text-[#302B27]/80 space-y-0.5">
        <div>
          <span className="text-[#B96545] font-bold">export const</span> runtime ={" "}
          <span className="text-[#873F30]">&quot;edge&quot;</span>;
        </div>
        <div>
          <span className="text-[#B96545] font-bold">export async function</span>{" "}
          <span className="text-[#302B27] font-semibold">POST</span>(req: Request) &#123;
        </div>
        <div className="pl-3 text-[#71645A]">
          <span className="text-[#B96545] font-bold">const</span> res ={" "}
          <span className="text-[#B96545] font-bold">await</span> orchestrate(req);
        </div>
        <div className="pl-3 text-[#B96545]">
          {"// latency: 8.2ms • zero-allocation"}
        </div>
        <div>&#125;</div>
      </div>
    </div>
  );
}

export function FloatingSecurityBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#FFFFFF]/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_10px_25px_-5px_rgba(48,43,39,0.12)] text-xs text-[#302B27] select-none ${className}`}
    >
      <div className="w-6 h-6 rounded-full bg-[#B96545] text-[#FFFFFF] flex items-center justify-center">
        <ShieldCheck className="w-3.5 h-3.5" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider text-[#B96545] font-semibold">
          Secure Engineering
        </div>
        <div className="text-xs font-medium text-[#302B27]">
          Type-Safe APIs &amp; Data Protection
        </div>
      </div>
    </div>
  );
}

export function FloatingImpactBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#873F30] text-[#FFFFFF] shadow-[0_15px_30px_-8px_rgba(135,63,48,0.35)] select-none ${className}`}
    >
      <div className="w-7 h-7 rounded-lg bg-[#FFFFFF]/15 flex items-center justify-center text-[#D5A98C]">
        <Sparkles className="w-4 h-4" />
      </div>
      <div>
        <div className="text-[10px] tracking-wider uppercase text-[#D5A98C] font-semibold">
          Engineered for Growth
        </div>
        <div className="text-xs font-medium text-[#FFFFFF]">
          High Performance &amp; Scalability
        </div>
      </div>
    </div>
  );
}

/**
 * Editorial Floating Badges matching the Reference Screenshot (Velora Studio Showcase)
 */
export function TypographyCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_15px_30px_-10px_rgba(48,43,39,0.12)] text-[#221E1B] select-none ${className}`}
    >
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#736B63] mb-1">
        Typography
      </div>
      <div className="font-serif text-3xl font-normal text-[#221E1B] leading-none mb-1">
        Aa
      </div>
      <div className="text-xs font-mono text-[#736B63]">
        Playfair Display + Inter
      </div>
    </div>
  );
}

export function ColorPaletteCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_15px_30px_-10px_rgba(48,43,39,0.12)] text-[#221E1B] select-none ${className}`}
    >
      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#736B63] mb-2.5">
        Color Palette
      </div>
      <div className="flex items-center gap-2">
        <span
          className="w-5 h-5 rounded-full bg-[#C46849] border border-black/10 shadow-sm"
          title="Terracotta #C46849"
        />
        <span
          className="w-5 h-5 rounded-full bg-[#8E9775] border border-black/10 shadow-sm"
          title="Sage Olive #8E9775"
        />
        <span
          className="w-5 h-5 rounded-full bg-[#EBE3D7] border border-black/10 shadow-sm"
          title="Soft Sand #EBE3D7"
        />
        <span
          className="w-5 h-5 rounded-full bg-[#221E1B] border border-black/10 shadow-sm"
          title="Deep Espresso #221E1B"
        />
      </div>
    </div>
  );
}

export function AestheticPillCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_15px_30px_-10px_rgba(48,43,39,0.12)] text-[#221E1B] select-none ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <div className="w-6 h-6 rounded-lg bg-[#C46849]/10 text-[#C46849] flex items-center justify-center shrink-0 mt-0.5">
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        <div className="space-y-0.5 text-xs">
          <div className="font-serif font-medium text-[#221E1B]">Clean UI/UX</div>
          <div className="text-[11px] text-[#736B63]">Modern Aesthetic</div>
          <div className="text-[10px] font-mono text-[#C46849] font-medium">Premium Look</div>
        </div>
      </div>
    </div>
  );
}

export function StudioPracticesCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#302B27]/10 shadow-[0_15px_30px_-10px_rgba(48,43,39,0.12)] text-[#221E1B] select-none ${className}`}
    >
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#302B27]/8">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C46849] font-semibold">
          Creative &amp; Tech
        </span>
        <span className="w-5 h-5 rounded-full bg-[#EBE3D7] flex items-center justify-center text-[#221E1B] text-[10px]">
          &rarr;
        </span>
      </div>
      <ul className="text-xs space-y-1 text-[#221E1B] font-normal">
        <li>&bull; Branding &amp; Identity</li>
        <li>&bull; Web &amp; Mobile Systems</li>
        <li>&bull; Product Design</li>
        <li>&bull; Motion Engineering</li>
      </ul>
    </div>
  );
}
