import { NextRequest, NextResponse } from "next/server";
import { adminNoStoreHeaders, requireAdminSession } from "@/lib/admin/http";
import { hashAdminPassword } from "@/lib/admin/password";
import { AdminRole } from "@/lib/admin/session";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

const USERNAME_PATTERN = /^[a-zA-Z0-9._@-]{3,80}$/;

function isValidRole(value: unknown): value is AdminRole {
  return value === "admin" || value === "super_admin";
}

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("response" in auth) {
    return auth.response;
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("admin_users")
      .select("id, username, role, is_active, created_at, updated_at")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[Admin users] List failed:", error.code ?? error.message);
      return NextResponse.json(
        { message: "Unable to load admin accounts right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ users: data ?? [] }, { headers: adminNoStoreHeaders });
  } catch (error) {
    console.error(
      "[Admin users] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Admin database is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request, {
    requireSameOrigin: true,
    requireSuperAdmin: true,
  });
  if ("response" in auth) {
    return auth.response;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Provide username, password, and role." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const payload =
    body && typeof body === "object"
      ? (body as { username?: unknown; password?: unknown; role?: unknown })
      : {};

  const username = typeof payload.username === "string" ? payload.username.trim() : "";
  const password = typeof payload.password === "string" ? payload.password : "";
  const role: AdminRole = isValidRole(payload.role) ? payload.role : "admin";

  if (!USERNAME_PATTERN.test(username)) {
    return NextResponse.json(
      {
        message:
          "Username must be 3–80 characters (letters, numbers, ., _, @, or -).",
      },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  if (password.length < 8 || password.length > 128) {
    return NextResponse.json(
      { message: "Password must be between 8 and 128 characters." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const passwordHash = await hashAdminPassword(password);
    const { data, error } = await getSupabaseAdminClient()
      .from("admin_users")
      .insert({
        username,
        password_hash: passwordHash,
        role,
        is_active: true,
      })
      .select("id, username, role, is_active, created_at, updated_at")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { message: "An admin account with that username already exists." },
          { status: 409, headers: adminNoStoreHeaders },
        );
      }
      console.error("[Admin users] Create failed:", error.code ?? error.message);
      return NextResponse.json(
        { message: "Unable to create admin account right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(
      { user: data },
      { status: 201, headers: adminNoStoreHeaders },
    );
  } catch (error) {
    console.error(
      "[Admin users] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Admin database is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}
