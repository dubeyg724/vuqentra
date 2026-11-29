"use client";

import React from "react";
import {
  Activity,
  CheckCircle2,
  Server,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";

export function LiveTelemetryWidget({
  categoryId,
  className = "",
}: {
  categoryId: string;
  className?: string;
}) {
  const getBadgeContent = () => {
    switch (categoryId) {
      case "saas-platforms":
        return {
          label: "MULTI-TENANT TELEMETRY",
          text: "11.4ms P99 Latency &bull; 0 Packet Drop",
          icon: Activity,
        };
      case "pos-business-systems":
        return {
          label: "OFFLINE TRANSACTION ENGINE",
          text: "Local SQLite Queue &bull; 100% Synced",
          icon: Zap,
        };
      case "mobile-applications":
        return {
          label: "MOBILE PERFORMANCE",
          text: "120 FPS Fluid Motion &bull; Zero Drops",
          icon: Smartphone,
        };
      case "business-management-tools":
        return {
          label: "AUTONOMOUS PIPELINE",
          text: "BullMQ Distributed Workers &bull; Active",
          icon: Server,
        };
      default:
        return {
          label: "LIVE TELEMETRY",
          text: "Sub-15ms Latency &bull; 99.99% Uptime",
          icon: Activity,
        };
    }
  };

  const content = getBadgeContent();
  const Icon = content.icon;

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[#221E1B]/12 shadow-[0_15px_30px_-8px_rgba(34,30,27,0.12)] text-[#221E1B] select-none ${className}`}
    >
      <div className="w-7 h-7 rounded-xl bg-[#C46849] text-white flex items-center justify-center shrink-0">
        <Icon className="w-3.5 h-3.5" />
      </div>
      <div>
        <div className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#C46849] font-semibold">
          {content.label}
        </div>
        <div
          className="text-xs font-serif font-medium text-[#221E1B]"
          dangerouslySetInnerHTML={{ __html: content.text }}
        />
      </div>
    </div>
  );
}

export function NotificationPopupWidget({
  categoryId,
  className = "",
}: {
  categoryId: string;
  className?: string;
}) {
  const getNotification = () => {
    switch (categoryId) {
      case "saas-platforms":
        return {
          tag: "Auto-Provisioning",
          title: "New Tenant Cluster Alpha Online",
          status: "Schema Isolated",
          time: "Just now",
        };
      case "pos-business-systems":
        return {
          tag: "Kitchen Routing",
          title: "Table 14 Ticket Dispatched to KDS",
          status: "1.2s Dispatch",
          time: "1m ago",
        };
      case "mobile-applications":
        return {
          tag: "Biometric Pass",
          title: "Unit 402 Keyless Access Granted",
          status: "Hardware Secured",
          time: "Just now",
        };
      case "business-management-tools":
        return {
          tag: "Accounting Sync",
          title: "Xero Payroll Batch Validated",
          status: "100% Synced",
          time: "3m ago",
        };
      default:
        return {
          tag: "Live Pipeline",
          title: "Workflow Engine Ingested Event",
          status: "200 OK",
          time: "Just now",
        };
    }
  };

  const notif = getNotification();

  return (
    <div
      className={`p-3 rounded-2xl bg-[#221E1B] text-white border border-[#4A443B] shadow-[0_20px_40px_-10px_rgba(34,30,27,0.35)] select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[8px] font-mono text-[#D5A98C] pb-1 border-b border-white/10 mb-1.5">
        <span className="flex items-center gap-1.5 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C46849] animate-pulse" />
          {notif.tag}
        </span>
        <span className="text-white/60">{notif.time}</span>
      </div>
      <div className="font-serif text-xs font-medium text-white leading-snug">
        {notif.title}
      </div>
      <div className="text-[9px] font-mono text-[#D5A98C] mt-1 flex items-center gap-1">
        <CheckCircle2 className="w-3 h-3 text-[#C46849]" />
        <span>{notif.status}</span>
      </div>
    </div>
  );
}

export function SecurityArchBadge({
  categoryId,
  className = "",
}: {
  categoryId: string;
  className?: string;
}) {
  const getLabel = () => {
    switch (categoryId) {
      case "saas-platforms":
        return "SOC2 Type II • Strict Data Isolation";
      case "pos-business-systems":
        return "PCI-DSS Level 1 • End-to-End Encrypted";
      case "mobile-applications":
        return "Biometric Enclave • Apple / Google Pay";
      case "business-management-tools":
        return "Zero-Trust Access • Audit Trail Logged";
      default:
        return "Enterprise Security • End-to-End Encrypted";
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAF6F0]/95 backdrop-blur-md border border-[#221E1B]/10 shadow-xs text-[10px] text-[#221E1B] select-none ${className}`}
    >
      <ShieldCheck className="w-3.5 h-3.5 text-[#C46849]" />
      <span className="font-mono text-[#736B63]">{getLabel()}</span>
    </div>
  );
}
