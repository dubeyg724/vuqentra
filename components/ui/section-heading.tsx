import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  dark = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col ${
        isCenter ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-block mb-3.5 text-xs font-semibold tracking-[0.22em] uppercase ${
            dark ? "text-[#D5A98C]" : "text-[#B96545]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.18] ${
          dark ? "text-[#F5F0E8]" : "text-[#302B27]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl font-normal ${
            dark ? "text-[#F5F0E8]/75" : "text-[#71645A]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
