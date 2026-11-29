import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "status" | "editorial" | "subtle" | "dark";
  className?: string;
  pulse?: boolean;
}

export function Badge({
  children,
  variant = "editorial",
  className = "",
  pulse = false,
}: BadgeProps) {
  const base =
    "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors";

  const variants = {
    editorial:
      "px-3.5 py-1.5 rounded-full bg-[#E8DCCB]/70 border border-[#302B27]/12 text-[#B96545] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    status:
      "px-3 py-1 rounded-full bg-[#D5A98C]/25 border border-[#B96545]/30 text-[#873F30]",
    subtle:
      "px-2.5 py-1 rounded-full bg-[#302B27]/5 border border-[#302B27]/8 text-[#302B27]/80",
    dark:
      "px-3 py-1.5 rounded-full bg-[#873F30] text-[#FFFFFF] border border-[#873F30]",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B96545] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B96545]" />
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
