import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { verifyAdminPassword } from "@/lib/admin/password";
import { getSupabaseAdminClient, hasSupabaseServerConfig } from "@/lib/supabase/server";

export const ADMIN_SESSION_COOKIE = "vuqentra_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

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
): Promise<boolean | null> {
  if (!hasSupabaseServerConfig()) {
    return null;
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("admin_users")
      .select("password_hash, is_active")
      .eq("username", username)
      .maybeSingle();

    if (error) {
      console.error("[Admin auth] Database lookup failed:", error.code ?? error.message);
      return null;
    }

    if (!data || !data.is_active) {
      await verifyAdminPassword(password, DUMMY_PASSWORD_HASH);
      return false;
    }

    return await verifyAdminPassword(password, data.password_hash);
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
): Promise<boolean> {
  if (typeof username !== "string" || typeof password !== "string") {
    return false;
  }

  const normalizedUsername = username.trim();
  if (!normalizedUsername || !password) {
    return false;
  }

  const dbResult = await verifyDatabaseAdminCredentials(normalizedUsername, password);
  if (dbResult === true) {
    return true;
  }

  const envConfig = getEnvAdminCredentials();
  if (!envConfig) {
    return false;
  }

  return (
    constantTimeEqual(normalizedUsername, envConfig.username) &&
    constantTimeEqual(password, envConfig.password)
  );
}

function signSession(expiry: string) {
  const sessionSecret = getSessionSecret();
  if (!sessionSecret) throw new Error("Admin session secret is not configured.");

  return createHmac("sha256", sessionSecret)
    .update(`vuqentra-admin:${expiry}`)
    .digest("base64url");
}

export function createAdminSessionToken() {
  const expiry = String(Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000);
  return `${expiry}.${signSession(expiry)}`;
}

export function verifyAdminSessionToken(token: string | undefined | null) {
  if (!token || !getSessionSecret()) return false;

  const [expiry, signature, ...extraParts] = token.split(".");
  if (!expiry || !signature || extraParts.length > 0 || !/^\d+$/.test(expiry)) {
    return false;
  }

  const expiresAt = Number(expiry);
  const now = Date.now();
  if (
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= now ||
    expiresAt > now + ADMIN_SESSION_MAX_AGE_SECONDS * 1000 + 60_000
  ) {
    return false;
  }

  try {
    return constantTimeEqual(signature, signSession(expiry));
  } catch {
    return false;
  }
}
