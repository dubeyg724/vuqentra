"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const DEDUPE_WINDOW_MS = 15_000;

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    const storageKey = `vq_visit:${pathname}`;
    const now = Date.now();

    try {
      const lastRecorded = window.sessionStorage.getItem(storageKey);
      if (lastRecorded && now - Number(lastRecorded) < DEDUPE_WINDOW_MS) {
        return;
      }
      window.sessionStorage.setItem(storageKey, String(now));
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }

    const payload = JSON.stringify({
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer : "",
    });

    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        const sent = navigator.sendBeacon("/api/analytics/visit", blob);
        if (sent) return;
      }
    } catch {
      // Fall back to fetch below
    }

    void fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
