import { createClient, SupabaseClient } from "@supabase/supabase-js";

let cachedAdminClient: SupabaseClient | null = null;

/**
 * Returns a server-only Supabase client initialized with the privileged service_role key.
 * This client bypasses Row Level Security (RLS) policies to securely insert records
 * on behalf of the server.
 *
 * CRITICAL SECURITY RULE:
 * This client and its key must NEVER be imported or used in client components.
 */
export function hasSupabaseServerConfig(): boolean {
  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  )?.trim();
  return Boolean(supabaseUrl && serviceRoleKey);
}

function isLikelyPublicKey(key: string): boolean {
  if (key.startsWith("sb_publishable_")) {
    return true;
  }

  const parts = key.split(".");
  if (parts.length !== 3) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as {
      role?: string;
    };
    return payload.role === "anon";
  } catch {
    return false;
  }
}

export function getSupabaseAdminClient(): SupabaseClient {
  if (cachedAdminClient) {
    return cachedAdminClient;
  }

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)?.trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY
  )?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Supabase server credentials missing. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your server environment."
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(supabaseUrl);
  } catch {
    throw new Error(
      "SUPABASE_URL is not a valid URL. Expected your Supabase Project URL (https://<project-ref>.supabase.co)."
    );
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error(
      `SUPABASE_URL must start with https:// (got ${parsedUrl.protocol}//). Do not use a postgresql:// connection string.`
    );
  }

  if (isLikelyPublicKey(serviceRoleKey)) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is set to an anon/publishable key. Use the privileged service_role (secret) key instead."
    );
  }

  cachedAdminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedAdminClient;
}
