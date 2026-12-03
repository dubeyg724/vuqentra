import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limiter";
import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";
import type { DeviceType } from "@/types/analytics";

const MAX_BODY_BYTES = 4096;
const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|mediapartners|facebookexternalhit|lighthouse|pagespeed|headless|vercel-screenshot|pingdom|uptimerobot|curl|wget|python-requests/i;

function decodeHeaderValue(raw: string | null, maxLen: number): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    return decodeURIComponent(trimmed).slice(0, maxLen) || null;
  } catch {
    return trimmed.slice(0, maxLen) || null;
  }
}

function parseUserAgent(ua: string | null): {
  deviceType: DeviceType;
  browser: string | null;
} {
  if (!ua) return { deviceType: "desktop", browser: null };

  const lower = ua.toLowerCase();
  let deviceType: DeviceType = "desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(lower)) {
    deviceType = "tablet";
  } else if (/mobile|iphone|ipod|android.*mobi|blackberry|iemobile|opera mini/i.test(lower)) {
    deviceType = "mobile";
  }

  let browser = "Other";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("opr/") || lower.includes("opera")) browser = "Opera";
  else if (lower.includes("chrome/") || lower.includes("crios/")) browser = "Chrome";
  else if (lower.includes("firefox/") || lower.includes("fxios/")) browser = "Firefox";
  else if (lower.includes("safari/")) browser = "Safari";

  return { deviceType, browser };
}

function normalizePath(rawPath: unknown): string | null {
  if (typeof rawPath !== "string") return null;
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith("/") || trimmed.length > 255) return null;

  // Strip control characters and keep clean pathname
  const clean = trimmed.replace(/[\u0000-\u001F\u007F]/g, "").split("?")[0];
  if (!clean || clean.startsWith("/admin") || clean.startsWith("/api")) {
    return null;
  }
  return clean;
}

function normalizeReferrer(rawRef: unknown, requestOrigin: string): string | null {
  if (typeof rawRef !== "string") return null;
  const trimmed = rawRef.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.origin === requestOrigin) return null; // Ignore internal navigation
    return parsed.href.slice(0, 512);
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    // Ignore Next.js prefetch requests and known bots
    if (
      req.headers.get("purpose") === "prefetch" ||
      req.headers.get("next-router-prefetch") === "1"
    ) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const userAgent = req.headers.get("user-agent")?.trim() ?? null;
    if (userAgent && BOT_UA_REGEX.test(userAgent)) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const contentLength = req.headers.get("content-length");
    if (contentLength && Number.parseInt(contentLength, 10) > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false }, { status: 413 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
    const path = normalizePath(payload.path);
    if (!path) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    if (!hasSupabaseServerConfig()) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const clientIp = getClientIp(req.headers).slice(0, 64);
    const rate = checkRateLimit(`visit:${clientIp}`, 60, 5 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json({ ok: true, limited: true });
    }

    const country = decodeHeaderValue(req.headers.get("x-vercel-ip-country"), 80);
    const region = decodeHeaderValue(req.headers.get("x-vercel-ip-country-region"), 80);
    const city = decodeHeaderValue(req.headers.get("x-vercel-ip-city"), 120);
    const referrer = normalizeReferrer(payload.referrer, req.nextUrl.origin);
    const { deviceType, browser } = parseUserAgent(userAgent);

    const { error } = await getSupabaseAdminClient()
      .from("page_visits")
      .insert({
        path,
        ip_address: clientIp,
        country,
        region,
        city,
        referrer,
        user_agent: userAgent ? userAgent.slice(0, 512) : null,
        device_type: deviceType,
        browser,
      });

    if (error) {
      // Never break public page UX if analytics table has not been migrated yet
      console.error("[Analytics visit] Insert failed:", error.code ?? error.message);
      return NextResponse.json({ ok: false }, { status: 202 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error(
      "[Analytics visit] Unexpected error:",
      err instanceof Error ? err.message : "Unknown error",
    );
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
