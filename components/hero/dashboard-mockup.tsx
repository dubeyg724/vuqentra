"use client";

import React, { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  Globe2,
  Lock,
  Radio,
  Server,
  Zap,
} from "lucide-react";

export function DashboardMockup() {
  const [activeTab, setActiveTab] = useState<"24h" | "7d" | "30d">("7d");
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // SVG Chart points
  const points = [
    { x: 20, y: 110, label: "Mon", val: "$142k", ops: "1.2M" },
    { x: 90, y: 88, label: "Tue", val: "$189k", ops: "1.4M" },
    { x: 160, y: 96, label: "Wed", val: "$176k", ops: "1.3M" },
    { x: 230, y: 64, label: "Thu", val: "$234k", ops: "1.7M" },
    { x: 300, y: 72, label: "Fri", val: "$218k", ops: "1.6M" },
    { x: 370, y: 40, label: "Sat", val: "$286k", ops: "1.9M" },
    { x: 440, y: 24, label: "Sun", val: "$342k", ops: "2.1M" },
  ];

  const svgPath = `M ${points.map((p) => `${p.x},${p.y}`).join(" L ")}`;
  const areaPath = `${svgPath} L 440,150 L 20,150 Z`;

  return (
    <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#302B27]/12 shadow-[0_25px_60px_-15px_rgba(48,43,39,0.12)] overflow-hidden transition-all duration-300">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#F5F0E8] border-b border-[#302B27]/10 text-xs text-[#302B27]/70 select-none">
        {/* Window controls */}
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20 inline-block hover:bg-red-400 transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20 inline-block hover:bg-amber-400 transition-colors" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#302B27]/20 inline-block hover:bg-stone-400 transition-colors" />
          <span className="ml-2 font-mono text-[10px] tracking-wider text-[#302B27]/50 hidden sm:inline">
            vuqentra-cloud-orchestrator
          </span>
        </div>

        {/* Address / Status Bar */}
        <div className="flex items-center gap-2 px-3 py-1 bg-[#FFFFFF] rounded-md border border-[#302B27]/8 text-[11px] font-mono text-[#302B27]/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <Lock className="w-3 h-3 text-[#B96545]" />
          <span>console.vuqentra.com/core/telemetry</span>
        </div>

        {/* System Indicator */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#D5A98C]/25 text-[#873F30] text-[10px] font-medium font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B96545] animate-pulse" />
            LIVE 99.99%
          </span>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-4 sm:p-6 bg-white space-y-5">
        {/* Header inside Dashboard */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#302B27]/8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B96545]">
                Digital Product Architecture
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[#E8DCCB] text-[#302B27]/80 font-mono">
                v4.8.2-prod
              </span>
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-medium text-[#302B27] mt-0.5">
              Enterprise Streaming & Cloud Infrastructure
            </h3>
          </div>

          {/* Time range selector tabs */}
          <div className="flex items-center bg-[#F5F0E8] p-1 rounded-lg border border-[#302B27]/8 self-start sm:self-auto">
            {(["24h", "7d", "30d"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                  activeTab === tab
                    ? "bg-[#B96545] text-[#FFFFFF] shadow-sm"
                    : "text-[#302B27]/60 hover:text-[#302B27]"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Metric 1 */}
          <div className="p-3.5 rounded-lg bg-[#F5F0E8]/80 border border-[#302B27]/8 hover:border-[#B96545]/30 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#71645A] mb-1.5">
              <span className="flex items-center gap-1.5 font-medium">
                <Zap className="w-3.5 h-3.5 text-[#B96545]" />
                Revenue Engine
              </span>
              <span className="flex items-center text-[11px] text-[#B96545] font-semibold">
                +28.4%
                <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-medium text-[#302B27]">
              $4,829,150
            </div>
            <div className="mt-1 text-[11px] text-[#71645A] font-mono">
              ARR Run Rate • Real-time
            </div>
          </div>

          {/* Metric 2 */}
          <div className="p-3.5 rounded-lg bg-[#F5F0E8]/80 border border-[#302B27]/8 hover:border-[#B96545]/30 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#71645A] mb-1.5">
              <span className="flex items-center gap-1.5 font-medium">
                <Cpu className="w-3.5 h-3.5 text-[#B96545]" />
                Latency (p99)
              </span>
              <span className="text-[11px] text-[#B96545] font-semibold">
                Edge Verified
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-medium text-[#302B27]">
              11.8 ms
            </div>
            <div className="mt-1 text-[11px] text-[#71645A] font-mono">
              Global Anycast Routing
            </div>
          </div>

          {/* Metric 3 */}
          <div className="p-3.5 rounded-lg bg-[#F5F0E8]/80 border border-[#302B27]/8 hover:border-[#B96545]/30 transition-colors">
            <div className="flex items-center justify-between text-xs text-[#71645A] mb-1.5">
              <span className="flex items-center gap-1.5 font-medium">
                <Radio className="w-3.5 h-3.5 text-[#B96545]" />
                Throughput
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#B96545] font-medium">
                <CheckCircle2 className="w-3 h-3 text-[#B96545]" />
                Zero drops
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-serif font-medium text-[#302B27]">
              1.84M <span className="text-xs font-sans text-[#71645A] font-normal">req/s</span>
            </div>
            <div className="mt-1 text-[11px] text-[#71645A] font-mono">
              Distributed Event Mesh
            </div>
          </div>
        </div>

        {/* Central Visualization Chart */}
        <div className="p-4 rounded-lg bg-[#F5F0E8]/50 border border-[#302B27]/8 relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#B96545]" />
              <span className="text-xs font-medium text-[#302B27]">
                Throughput Trajectory & Service Scaling
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#71645A]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#B96545]" />
                Processed Ops
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D5A98C]" />
                Cache Hit (99.4%)
              </span>
            </div>
          </div>

          {/* SVG Graph */}
          <div className="w-full h-36 relative">
            <svg
              viewBox="0 0 460 160"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B96545" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#B96545" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#D5A98C" />
                  <stop offset="100%" stopColor="#B96545" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line
                x1="20"
                y1="30"
                x2="440"
                y2="30"
                stroke="#302B27"
                strokeOpacity="0.06"
                strokeDasharray="4 4"
              />
              <line
                x1="20"
                y1="75"
                x2="440"
                y2="75"
                stroke="#302B27"
                strokeOpacity="0.06"
                strokeDasharray="4 4"
              />
              <line
                x1="20"
                y1="120"
                x2="440"
                y2="120"
                stroke="#302B27"
                strokeOpacity="0.06"
                strokeDasharray="4 4"
              />

              {/* Area Fill */}
              <path d={areaPath} fill="url(#chartGradient)" />

              {/* Trend Line */}
              <path
                d={svgPath}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data Interactive Nodes */}
              {points.map((pt, index) => (
                <g key={index} className="cursor-pointer">
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoveredPoint === index ? 6 : 4}
                    fill={hoveredPoint === index ? "#B96545" : "#FFFFFF"}
                    stroke="#B96545"
                    strokeWidth={hoveredPoint === index ? 3 : 2}
                    className="transition-all duration-200"
                    onMouseEnter={() => setHoveredPoint(index)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  <text
                    x={pt.x}
                    y={145}
                    textAnchor="middle"
                    fill="#302B27"
                    opacity="0.5"
                    fontSize="10"
                    fontFamily="Inter, sans-serif"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Hover Tooltip */}
            {hoveredPoint !== null && (
              <div
                className="absolute z-10 px-2.5 py-1.5 rounded bg-[#873F30] text-[#FFFFFF] text-[10px] font-mono shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-full transition-all"
                style={{
                  left: `${(points[hoveredPoint].x / 460) * 100}%`,
                  top: `${(points[hoveredPoint].y / 160) * 100 - 10}%`,
                }}
              >
                <div>Volume: {points[hoveredPoint].val}</div>
                <div className="text-[#D5A98C]">Ops: {points[hoveredPoint].ops}/s</div>
              </div>
            )}
          </div>
        </div>

        {/* Microservices Pipeline Stages */}
        <div className="pt-2 border-t border-[#302B27]/8">
          <div className="text-[10px] font-semibold tracking-wider text-[#71645A] uppercase mb-2">
            Active Engineering Pipeline
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
            <div className="flex items-center gap-2 p-2 rounded bg-[#F5F0E8] border border-[#302B27]/6 text-[#302B27]">
              <Globe2 className="w-3.5 h-3.5 text-[#B96545]" />
              <div className="truncate">
                <span className="block text-[9px] text-[#71645A] uppercase">Stage 01</span>
                Edge Router
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-[#F5F0E8] border border-[#302B27]/6 text-[#302B27]">
              <Server className="w-3.5 h-3.5 text-[#B96545]" />
              <div className="truncate">
                <span className="block text-[9px] text-[#71645A] uppercase">Stage 02</span>
                App Runtime
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-[#F5F0E8] border border-[#302B27]/6 text-[#302B27]">
              <Database className="w-3.5 h-3.5 text-[#B96545]" />
              <div className="truncate">
                <span className="block text-[9px] text-[#71645A] uppercase">Stage 03</span>
                Vector Store
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 rounded bg-[#D5A98C]/25 border border-[#B96545]/30 text-[#873F30]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#873F30]" />
              <div className="truncate font-medium">
                <span className="block text-[9px] text-[#873F30]/70 uppercase">Stage 04</span>
                Zero-Loss Sync
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
