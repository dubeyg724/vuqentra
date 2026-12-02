import React from "react";

interface VuqentraLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Shared Vuqentra architectural V monogram badge + Playfair Display editorial wordmark.
 */
export function VuqentraLogo({ variant = "light", className = "" }: VuqentraLogoProps) {
  const isDark = variant === "dark";
  const wordmarkColor = isDark ? "text-[#FBF8F3]" : "text-[#1A1715]";
  const badgeBg = isDark ? "#26211D" : "#1A1715";
  const badgeBorder = isDark ? "rgba(251, 248, 243, 0.16)" : "rgba(26, 23, 21, 0.12)";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural Rounded Frame */}
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          rx="8"
          fill={badgeBg}
          stroke={badgeBorder}
          strokeWidth="1.5"
        />
        {/* Left Ivory Ribbon Arm */}
        <path
          d="M8.75 9.5L15.1 22.5H17.3L12.1 9.5H8.75Z"
          fill="#FBF8F3"
        />
        {/* Right Terracotta Architectural Return */}
        <path
          d="M17.3 22.5L23.25 9.5H19.9L15.95 18.45L17.3 22.5Z"
          fill="#C85A32"
        />
      </svg>

      <span
        className={`inline-flex items-baseline gap-0.5 font-serif text-[22px] sm:text-[24px] font-medium tracking-[-0.025em] leading-none ${wordmarkColor}`}
      >
        <span>Vuqentra</span>
        <span className="text-[#C85A32]" aria-hidden="true">
          .
        </span>
      </span>
    </span>
  );
}
