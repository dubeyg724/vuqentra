import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "vuqentra_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 8;

function getAdminConfig() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!username || !password || !sessionSecret || sessionSecret.length < 32) {
    return null;
  }

  return { username, password, sessionSecret };
}

export function isAdminConfigured() {
  return getAdminConfig() !== null;
}

function constantTimeEqual(left: string, right: string) {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyAdminCredentials(username: unknown, password: unknown) {
  const config = getAdminConfig();
  if (!config || typeof username !== "string" || typeof password !== "string") {
    return false;
  }

  return (
    constantTimeEqual(username, config.username) &&
    constantTimeEqual(password, config.password)
  );
}

function signSession(expiry: string) {
  const config = getAdminConfig();
  if (!config) throw new Error("Admin access is not configured.");

  return createHmac("sha256", config.sessionSecret)
    .update(`vuqentra-admin:${expiry}`)
    .digest("base64url");
}

export function createAdminSessionToken() {
  const expiry = String(Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000);
  return `${expiry}.${signSession(expiry)}`;
}

export function verifyAdminSessionToken(token: string | undefined | null) {
  if (!token || !getAdminConfig()) return false;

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
