"use client";

import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="w-10 h-10 rounded-full dark-editorial-pill flex items-center justify-center text-ivory hover-bg-terracotta transition-all cursor-pointer self-end sm:self-auto shrink-0"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
