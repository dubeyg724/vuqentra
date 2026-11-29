import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from "@/lib/admin/session";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limiter";

const noStoreHeaders = { "Cache-Control": "no-store" };

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === request.nextUrl.origin);
}

export async function GET(request: NextRequest) {
  return NextResponse.json(
    {
      authenticated: verifyAdminSessionToken(
        request.cookies.get(ADMIN_SESSION_COOKIE)?.value,
      ),
    },
    { headers: noStoreHeaders },
  );
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { message: "Request origin could not be verified." },
      { status: 403, headers: noStoreHeaders },
    );
  }

  const rateLimit = checkRateLimit(getClientIp(request.headers), 5, 15 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "Too many sign-in attempts. Please try again later." },
      {
        status: 429,
        headers: {
          ...noStoreHeaders,
          "Retry-After": String(rateLimit.resetSeconds),
        },
      },
    );
  }

  if (!isAdminConfigured()) {
    console.error("[Admin auth] Admin access is not configured:", {
      hasSessionSecret: Boolean(
        process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim().length >= 32,
      ),
      hasSupabase: Boolean(
        (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim() &&
          (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY)?.trim(),
      ),
      hasEnvCredentials: Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD),
    });
    return NextResponse.json(
      { message: "Admin access is not configured on this server." },
      { status: 503, headers: noStoreHeaders },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8_192) {
    return NextResponse.json(
      { message: "Sign-in request is too large." },
      { status: 413, headers: noStoreHeaders },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Enter your admin username and password." },
      { status: 400, headers: noStoreHeaders },
    );
  }

  const credentials =
    body && typeof body === "object"
      ? (body as { username?: unknown; password?: unknown })
      : {};

  if (!(await verifyAdminCredentials(credentials.username, credentials.password))) {
    return NextResponse.json(
      { message: "The username or password is incorrect." },
      { status: 401, headers: noStoreHeaders },
    );
  }

  const response = NextResponse.json({ authenticated: true }, { headers: noStoreHeaders });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: createAdminSessionToken(),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
  return response;
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { message: "Request origin could not be verified." },
      { status: 403, headers: noStoreHeaders },
    );
  }

  const response = NextResponse.json({ authenticated: false }, { headers: noStoreHeaders });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
