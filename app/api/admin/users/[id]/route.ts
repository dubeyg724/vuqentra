import { NextRequest, NextResponse } from "next/server";
import {
  adminNoStoreHeaders,
  isValidUuid,
  requireAdminSession,
} from "@/lib/admin/http";
import { hashAdminPassword } from "@/lib/admin/password";
import { AdminRole } from "@/lib/admin/session";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

interface AdminUserRow {
  id: string;
  username: string;
  role: AdminRole;
  is_active: boolean;
}

async function countOtherActiveSuperAdmins(excludeId: string) {
  const { count, error } = await getSupabaseAdminClient()
    .from("admin_users")
    .select("id", { count: "exact", head: true })
    .eq("role", "super_admin")
    .eq("is_active", true)
    .neq("id", excludeId);

  if (error) {
    throw error;
  }
  return count ?? 0;
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = requireAdminSession(request, {
    requireSameOrigin: true,
    requireSuperAdmin: true,
  });
  if ("response" in auth) {
    return auth.response;
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { message: "Invalid admin user ID." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const payload =
    body && typeof body === "object"
      ? (body as { role?: unknown; is_active?: unknown; password?: unknown })
      : {};

  try {
    const supabase = getSupabaseAdminClient();
    const { data: existing, error: fetchError } = await supabase
      .from("admin_users")
      .select("id, username, role, is_active")
      .eq("id", id)
      .single<AdminUserRow>();

    if (fetchError || !existing) {
      if (fetchError?.code === "PGRST116") {
        return NextResponse.json(
          { message: "Admin account not found." },
          { status: 404, headers: adminNoStoreHeaders },
        );
      }
      return NextResponse.json(
        { message: "Unable to load admin account." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    const updates: {
      role?: AdminRole;
      is_active?: boolean;
      password_hash?: string;
      updated_at: string;
    } = {
      updated_at: new Date().toISOString(),
    };

    const isSelf = existing.username === auth.user.username;

    if (payload.role !== undefined) {
      if (payload.role !== "admin" && payload.role !== "super_admin") {
        return NextResponse.json(
          { message: "Role must be admin or super_admin." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
      if (isSelf && payload.role !== existing.role) {
        return NextResponse.json(
          { message: "You cannot change your own role." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
      updates.role = payload.role;
    }

    if (payload.is_active !== undefined) {
      if (typeof payload.is_active !== "boolean") {
        return NextResponse.json(
          { message: "is_active must be a boolean." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
      if (isSelf && !payload.is_active) {
        return NextResponse.json(
          { message: "You cannot deactivate your own account." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
      updates.is_active = payload.is_active;
    }

    if (payload.password !== undefined) {
      if (
        typeof payload.password !== "string" ||
        payload.password.length < 8 ||
        payload.password.length > 128
      ) {
        return NextResponse.json(
          { message: "New password must be between 8 and 128 characters." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
      updates.password_hash = await hashAdminPassword(payload.password);
    }

    const nextRole = updates.role ?? existing.role;
    const nextActive = updates.is_active ?? existing.is_active;
    if (existing.role === "super_admin" && existing.is_active && (nextRole !== "super_admin" || !nextActive)) {
      const remaining = await countOtherActiveSuperAdmins(existing.id);
      if (remaining === 0) {
        return NextResponse.json(
          { message: "At least one active super_admin account must remain." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
    }

    const { data, error } = await supabase
      .from("admin_users")
      .update(updates)
      .eq("id", id)
      .select("id, username, role, is_active, created_at, updated_at")
      .single();

    if (error || !data) {
      console.error("[Admin users] Update failed:", error?.code ?? error?.message);
      return NextResponse.json(
        { message: "Unable to update admin account right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ user: data }, { headers: adminNoStoreHeaders });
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

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = requireAdminSession(request, {
    requireSameOrigin: true,
    requireSuperAdmin: true,
  });
  if ("response" in auth) {
    return auth.response;
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { message: "Invalid admin user ID." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const supabase = getSupabaseAdminClient();
    const { data: existing, error: fetchError } = await supabase
      .from("admin_users")
      .select("id, username, role, is_active")
      .eq("id", id)
      .single<AdminUserRow>();

    if (fetchError || !existing) {
      if (fetchError?.code === "PGRST116") {
        return NextResponse.json(
          { message: "Admin account not found." },
          { status: 404, headers: adminNoStoreHeaders },
        );
      }
      return NextResponse.json(
        { message: "Unable to load admin account." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    if (existing.username === auth.user.username) {
      return NextResponse.json(
        { message: "You cannot delete your own account while signed in." },
        { status: 400, headers: adminNoStoreHeaders },
      );
    }

    if (existing.role === "super_admin" && existing.is_active) {
      const remaining = await countOtherActiveSuperAdmins(existing.id);
      if (remaining === 0) {
        return NextResponse.json(
          { message: "At least one active super_admin account must remain." },
          { status: 400, headers: adminNoStoreHeaders },
        );
      }
    }

    const { error } = await supabase.from("admin_users").delete().eq("id", id);
    if (error) {
      console.error("[Admin users] Delete failed:", error.code ?? error.message);
      return NextResponse.json(
        { message: "Unable to delete admin account right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ deletedId: id }, { headers: adminNoStoreHeaders });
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
