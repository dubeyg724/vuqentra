import React from "react";
import Image from "next/image";

export function HeroVisual() {
  return (
    <div className="relative w-full select-none">
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden">
        <Image
          src="/images/hero-bookitstays-studio.jpg"
          alt="BookItStays property management dashboard displayed on a MacBook Pro on a warm travertine shelf beside a ceramic olive vase"
          fill
          priority
          fetchPriority="high"
          quality={85}
          sizes="(max-width: 1024px) 100vw, 820px"
          className="object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.015]"
        />

        {/* Soft seamless blend into #FBF8F3 hero background */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to right, #FBF8F3 0%, transparent 10%, transparent 92%, #FBF8F3 100%), linear-gradient(to bottom, #FBF8F3 0%, transparent 12%, transparent 94%, #FBF8F3 100%)",
          }}
        />
      </div>
    </div>
  );
}
