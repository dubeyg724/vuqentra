import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { verifyAdminPassword } from "@/lib/admin/password";
import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";

export const ADMIN_SESSION_COOKIE = "vuqentra_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

export type AdminRole = "admin" | "super_admin";

export interface AdminSessionUser {
  username: string;
  role: AdminRole;
  source: "db" | "env";
}

interface SessionTokenPayload {
  u: string;
  r: AdminRole;
  s: "db" | "env";
  exp: number;
}

// Precomputed dummy hash used to equalize work when a username is missing in DB.
const DUMMY_PASSWORD_HASH =
  "scrypt$16384$8$1$00000000000000000000000000000000$" + "00".repeat(64);

let warnedShortSecret = false;

function getSessionSecret(): string | null {
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (sessionSecret && sessionSecret.length >= 32) {
    return sessionSecret;
  }

  if (sessionSecret && !warnedShortSecret) {
    warnedShortSecret = true;
    console.warn(
      "[Admin auth] ADMIN_SESSION_SECRET is shorter than 32 characters; ignoring weak secret.",
    );
  }

  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  )?.trim();
  if (serviceRoleKey) {
    return createHmac("sha256", serviceRoleKey)
      .update("vuqentra-admin-session-signing-v1")
      .digest("base64url");
  }

  return null;
}

function getEnvAdminCredentials() {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    return null;
  }

  return { username, password };
}

export function isAdminConfigured() {
  return (
    getSessionSecret() !== null &&
    (hasSupabaseServerConfig() || getEnvAdminCredentials() !== null)
  );
}

function constantTimeEqual(left: string, right: string) {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

async function verifyDatabaseAdminCredentials(
  username: string,
  password: string,
): Promise<AdminSessionUser | null> {
  if (!hasSupabaseServerConfig()) {
    return null;
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("admin_users")
      .select("username, role, password_hash, is_active")
      .eq("username", username)
      .maybeSingle();

    if (error) {
      console.error("[Admin auth] Database lookup failed:", error.code ?? error.message);
      return null;
    }

    if (!data || !data.is_active) {
      await verifyAdminPassword(password, DUMMY_PASSWORD_HASH);
      return null;
    }

    const valid = await verifyAdminPassword(password, data.password_hash);
    if (!valid) {
      return null;
    }

    return {
      username: data.username,
      role: data.role === "super_admin" ? "super_admin" : "admin",
      source: "db",
    };
  } catch (error) {
    console.error(
      "[Admin auth] Unexpected database lookup error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return null;
  }
}

/**
 * Verifies admin credentials against `public.admin_users` in Supabase first,
 * falling back to `ADMIN_USERNAME` / `ADMIN_PASSWORD` environment variables.
 */
export async function verifyAdminCredentials(
  username: unknown,
  password: unknown,
): Promise<AdminSessionUser | null> {
  if (typeof username !== "string" || typeof password !== "string") {
    return null;
  }

  const normalizedUsername = username.trim();
  if (!normalizedUsername || !password) {
    return null;
  }

  const dbUser = await verifyDatabaseAdminCredentials(normalizedUsername, password);
  if (dbUser) {
    return dbUser;
  }

  const envConfig = getEnvAdminCredentials();
  if (!envConfig) {
    return null;
  }

  if (
    constantTimeEqual(normalizedUsername, envConfig.username) &&
    constantTimeEqual(password, envConfig.password)
  ) {
    return {
      username: envConfig.username,
      role: "super_admin",
      source: "env",
    };
  }

  return null;
}

function signValue(value: string) {
  const sessionSecret = getSessionSecret();
  if (!sessionSecret) throw new Error("Admin session secret is not configured.");

  return createHmac("sha256", sessionSecret)
    .update(`vuqentra-admin:${value}`)
    .digest("base64url");
}

export function createAdminSessionToken(
  user: AdminSessionUser = { username: "admin", role: "super_admin", source: "env" },
) {
  const exp = Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000;
  const payload: SessionTokenPayload = {
    u: user.username,
    r: user.role,
    s: user.source,
    exp,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${encodedPayload}.${signValue(encodedPayload)}`;
}

function isValidExpiry(expiresAt: number) {
  const now = Date.now();
  return (
    Number.isSafeInteger(expiresAt) &&
    expiresAt > now &&
    expiresAt <= now + ADMIN_SESSION_MAX_AGE_SECONDS * 1000 + 60_000
  );
}

export function verifyAdminSession(token: string | undefined | null): AdminSessionUser | null {
  if (!token || !getSessionSecret()) return null;

  const [part, signature, ...extraParts] = token.split(".");
  if (!part || !signature || extraParts.length > 0) {
    return null;
  }

  try {
    if (!constantTimeEqual(signature, signValue(part))) {
      return null;
    }
  } catch {
    return null;
  }

  // Backward compatibility with legacy `${expiry}.${hmac}` cookies.
  if (/^\d+$/.test(part)) {
    const expiresAt = Number(part);
    if (!isValidExpiry(expiresAt)) return null;
    return { username: "admin", role: "super_admin", source: "env" };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(part, "base64url").toString("utf8"),
    ) as Partial<SessionTokenPayload>;

    if (
      typeof parsed.u !== "string" ||
      !parsed.u ||
      (parsed.r !== "admin" && parsed.r !== "super_admin") ||
      (parsed.s !== "db" && parsed.s !== "env") ||
      typeof parsed.exp !== "number" ||
      !isValidExpiry(parsed.exp)
    ) {
      return null;
    }

    return { username: parsed.u, role: parsed.r, source: parsed.s };
  } catch {
    return null;
  }
}

export function verifyAdminSessionToken(token: string | undefined | null) {
  return verifyAdminSession(token) !== null;
}
