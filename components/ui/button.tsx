"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  withArrow?: boolean;
  arrowType?: "up-right" | "right";
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external = false,
  withArrow = false,
  arrowType = "up-right",
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center font-medium no-underline transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B96545] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E8] disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs tracking-wider uppercase px-4 py-2 rounded-full gap-1.5",
    md: "text-sm tracking-wide px-5 py-2.5 rounded-full gap-2",
    lg: "text-base tracking-wide px-7 py-3.5 rounded-full gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-[#B96545] text-[#FFFFFF] hover:bg-[#873F30] shadow-sm hover:shadow-md active:scale-[0.98]",
    secondary:
      "bg-[#E8DCCB] text-[#302B27] hover:bg-[#ded0bd] border border-[#302B27]/10 hover:border-[#302B27]/20 active:scale-[0.98]",
    outline:
      "bg-transparent text-[#B96545] border border-[#B96545]/40 hover:border-[#B96545] hover:bg-[#B96545]/8 active:scale-[0.98]",
    ghost:
      "bg-transparent text-[#302B27] hover:text-[#B96545] hover:bg-[#302B27]/5",
  };

  const ArrowIcon = arrowType === "up-right" ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span className="inline-flex transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowIcon
            className={size === "sm" ? "w-3.5 h-3.5" : size === "lg" ? "w-4.5 h-4.5" : "w-4 h-4"}
          />
        </span>
      )}
    </>
  );

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...props}>
      {content}
    </button>
  );
}
