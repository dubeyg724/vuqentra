"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { VuqentraLogo } from "@/components/ui/vuqentra-logo";

interface VuqentraHomeLinkProps {
  variant?: "light" | "dark";
  className?: string;
  onNavigate?: () => void;
}

/**
 * Clickable Vuqentra brand link that returns to the top of the home page
 * smoothly when already on "/" (or navigates to "/" from any subpage).
 */
export function VuqentraHomeLink({
  variant = "light",
  className = "",
  onNavigate,
}: VuqentraHomeLinkProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();

    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <Link
      href="/"
      scroll={true}
      onClick={handleClick}
      aria-label="Vuqentra Home"
      className={`group inline-flex items-center no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B34A24] rounded-md ${className}`}
    >
      <VuqentraLogo variant={variant} />
    </Link>
  );
}
