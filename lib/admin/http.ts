import "server-only";

import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  AdminSessionUser,
  verifyAdminSession,
} from "@/lib/admin/session";

export const adminNoStoreHeaders = { "Cache-Control": "no-store" };

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}

export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === request.nextUrl.origin);
}

export function requireAdminSession(
  request: NextRequest,
  options: { requireSameOrigin?: boolean; requireSuperAdmin?: boolean } = {},
): { user: AdminSessionUser } | { response: NextResponse } {
  if (options.requireSameOrigin && !isSameOriginRequest(request)) {
    return {
      response: NextResponse.json(
        { message: "Request origin could not be verified." },
        { status: 403, headers: adminNoStoreHeaders },
      ),
    };
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const user = verifyAdminSession(token);
  if (!user) {
    return {
      response: NextResponse.json(
        { message: "Admin sign-in required." },
        { status: 401, headers: adminNoStoreHeaders },
      ),
    };
  }

  if (options.requireSuperAdmin && user.role !== "super_admin") {
    return {
      response: NextResponse.json(
        { message: "Super admin access is required for this action." },
        { status: 403, headers: adminNoStoreHeaders },
      ),
    };
  }

  return { user };
}
