"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Refined dark-surface updates subscription input for the Vuqentra footer.
 */
export function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "subscribed">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("subscribed");
    setEmail("");
  };

  if (status === "subscribed") {
    return (
      <div className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#25211D] border border-[#C85A32]/50 text-xs text-[#FBF8F3]">
        <Check className="w-4 h-4 text-[#C85A32] shrink-0" />
        <span>Thanks &mdash; we&rsquo;ll share updates as products ship.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-2">
      <div className="flex items-stretch p-1 rounded-xl bg-[#24201D] border border-white/12 focus-within:border-[#C85A32] transition-colors">
        <label htmlFor="footer-updates-email" className="sr-only">
          Email address for updates
        </label>
        <input
          id="footer-updates-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="you@company.com"
          className="min-w-0 flex-1 px-3 py-2 bg-transparent text-[#FBF8F3] placeholder:text-[#FBF8F3]/40 text-xs focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe for updates"
          className="px-3.5 py-2 rounded-lg bg-[#C85A32] hover:bg-[#B34A24] text-white text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center shrink-0"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      {status === "error" && (
        <p className="text-[11px] text-[#D5A98C]">Please enter a valid email address.</p>
      )}
    </form>
  );
}
