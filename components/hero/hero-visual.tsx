import React from "react";
import { ProductSuiteMockup } from "./product-suite-mockup";

export function HeroVisual() {
  return (
    <div className="relative w-full select-none">
      {/* Layered Warm Sand & Paper Architectural Frame */}
      <div
        className="pointer-events-none absolute -inset-3 sm:-inset-5 rounded-[28px] bg-sand border border-ink-subtle -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-3 -right-3 w-28 h-28 rounded-3xl bg-paper border border-ink-subtle hidden sm:block -z-20"
        aria-hidden="true"
      />

      {/* Coherent Interactive Product Showcase */}
      <div className="relative z-10">
        <ProductSuiteMockup />
      </div>
    </div>
  );
}
