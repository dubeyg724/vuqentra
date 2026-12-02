import React from "react";
import {
  Bell,
  Building2,
  CreditCard,
  FileText,
  Home,
  LayoutDashboard,
  LineChart,
  Ticket,
  Users,
  Wrench,
} from "lucide-react";

const SIDEBAR_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Properties", icon: Building2, active: false },
  { label: "Residents", icon: Users, active: false },
  { label: "Leases", icon: FileText, active: false },
  { label: "Invoices", icon: CreditCard, active: false },
  { label: "Maintenance", icon: Wrench, active: false },
  { label: "Reports", icon: LineChart, active: false },
];

const KPI_CARDS = [
  { value: "3", label: "Properties" },
  { value: "20", label: "Tenants" },
  { value: "5", label: "Active Leases" },
  { value: "10", label: "Invoices" },
];

const BAR_DATA = [
  { label: "Mon", height: 34, accent: false },
  { label: "Tue", height: 46, accent: false },
  { label: "Wed", height: 64, accent: false },
  { label: "Thu", height: 48, accent: false },
  { label: "Fri", height: 78, accent: false },
  { label: "Sat", height: 66, accent: true },
  { label: "Sun", height: 74, accent: true },
];

const RECENT_ACTIVITIES = [
  {
    title: "New booking created",
    icon: Home,
    badgeClass: "bg-[#C85A32]/15 text-[#C85A32]",
  },
  {
    title: "Maintenance ticket updated",
    icon: Ticket,
    badgeClass: "bg-[#2A5342]/15 text-[#2A5342]",
  },
  {
    title: "Invoice generated",
    icon: FileText,
    badgeClass: "bg-[#D5A98C]/35 text-[#B34A24]",
  },
];

/**
 * Crisp MacBook-framed Stayora dashboard preview scaled for clean 16:10 hero proportions.
 */
export function StayoraHeroMockup() {
  return (
    <div className="relative w-full">
      {/* MacBook Screen Bezel */}
      <div className="mx-auto w-[93%] rounded-t-[12px] sm:rounded-t-[16px] bg-[#141210] p-[5px] sm:p-[7px] pb-[6px] sm:pb-[8px] shadow-[0_22px_46px_-14px_rgba(26,23,21,0.36)] border border-white/10">
        {/* Inner App Viewport */}
        <div className="rounded-[7px] sm:rounded-[10px] bg-[#FBF8F3] overflow-hidden border border-black/15">
          {/* Top White App Bar */}
          <div className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-white border-b border-[rgba(26,23,21,0.08)] flex items-center justify-between">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M3.5 5.5L11.2 22.5H14L8.6 5.5H3.5Z" fill="#C85A32" />
                <path d="M14 22.5L16.8 22.5L24.5 5.5H19.4L14 22.5Z" fill="#B34A24" />
                <path d="M11.2 22.5L14 14.2L16.8 22.5H11.2Z" fill="#D5A98C" />
              </svg>
              <span className="font-sans text-[10px] sm:text-[11px] font-semibold text-[#1A1715] tracking-tight">
                BookItStays
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#FBF8F3] border border-[rgba(26,23,21,0.08)] flex items-center justify-center text-[#5C544D]">
                <Bell className="w-2.5 h-2.5" />
              </span>
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#C85A32] text-white text-[8px] sm:text-[9px] font-semibold flex items-center justify-center">
                M
              </span>
            </div>
          </div>

          {/* App Body */}
          <div className="flex bg-[#FBF8F3]">
            {/* Left Sidebar */}
            <aside className="hidden sm:block w-[112px] lg:w-[120px] shrink-0 bg-[#F8F4EC] border-r border-[rgba(26,23,21,0.07)] p-2 space-y-0.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded text-[9px] font-medium ${
                      item.active
                        ? "bg-[#C85A32] text-white shadow-xs"
                        : "text-[#5C544D]"
                    }`}
                  >
                    <Icon className="w-2.5 h-2.5 shrink-0" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </div>
                );
              })}
            </aside>

            {/* Main Dashboard Canvas */}
            <div className="flex-1 min-w-0 p-2.5 sm:p-3 space-y-2 sm:space-y-2.5">
              <div className="text-[11px] sm:text-xs font-semibold text-[#1A1715]">
                Dashboard
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-4 gap-1.5">
                {KPI_CARDS.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-md bg-white border border-[rgba(26,23,21,0.08)] px-2 py-1.5"
                  >
                    <div className="text-xs sm:text-sm font-semibold text-[#1A1715] leading-tight">
                      {kpi.value}
                    </div>
                    <div className="text-[7.5px] sm:text-[8.5px] text-[#5C544D] mt-0.5 whitespace-nowrap">
                      {kpi.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Rent Collection & Recent Activities */}
              <div className="grid grid-cols-12 gap-2">
                {/* Rent Collection Bar Chart */}
                <div className="col-span-5 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] p-2 sm:p-2.5 flex flex-col justify-between">
                  <div className="text-[9px] sm:text-[9.5px] font-semibold text-[#1A1715] mb-1.5">
                    Rent Collection
                  </div>

                  <div className="relative h-14 sm:h-[68px] flex items-end justify-between gap-1 pt-1 border-b border-[rgba(26,23,21,0.08)]">
                    {BAR_DATA.map((bar) => (
                      <div
                        key={bar.label}
                        className="flex-1 flex flex-col items-center justify-end h-full"
                      >
                        <div
                          className="w-full rounded-t-[2px] overflow-hidden"
                          style={{
                            height: `${bar.height}%`,
                            background: bar.accent
                              ? "linear-gradient(to bottom, #C85A32 0%, #E7A983 100%)"
                              : "linear-gradient(to bottom, #E8AE87 0%, #F4D5C0 100%)",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="hidden sm:flex items-center justify-between pt-1 text-[6.5px] text-[#5C544D]">
                    {BAR_DATA.map((bar) => (
                      <span key={bar.label} className="flex-1 text-center">
                        {bar.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Activities */}
                <div className="col-span-7 rounded-lg bg-white border border-[rgba(26,23,21,0.08)] p-2 sm:p-2.5 space-y-1.5">
                  <div className="text-[9px] sm:text-[9.5px] font-semibold text-[#1A1715]">
                    Recent Activities
                  </div>

                  <div className="space-y-1">
                    {RECENT_ACTIVITIES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="flex items-center gap-1.5 rounded-md bg-[#FBF8F3] border border-[rgba(26,23,21,0.06)] px-1.5 sm:px-2 py-1"
                        >
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${item.badgeClass}`}
                          >
                            <Icon className="w-2.5 h-2.5" />
                          </span>
                          <span className="text-[8px] sm:text-[8.5px] font-medium text-[#1A1715] whitespace-nowrap">
                            {item.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Silver Aluminum MacBook Deck */}
      <div className="relative mx-auto w-full h-[8px] sm:h-[11px] rounded-b-lg bg-gradient-to-b from-[#ECEAE6] via-[#D8D3CC] to-[#B7B0A7] border-t border-white/70 shadow-[0_8px_18px_-4px_rgba(26,23,21,0.38)]">
        <div className="mx-auto w-12 sm:w-16 h-[3px] rounded-b-md bg-[#A69F96]" />
      </div>
    </div>
  );
}
