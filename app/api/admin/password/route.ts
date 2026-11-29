import { NextRequest, NextResponse } from "next/server";
import { adminNoStoreHeaders, requireAdminSession } from "@/lib/admin/http";
import { hashAdminPassword } from "@/lib/admin/password";
import { verifyAdminCredentials } from "@/lib/admin/session";
import { getSupabaseAdminClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Provide your current and new password." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const payload =
    body && typeof body === "object"
      ? (body as { currentPassword?: unknown; newPassword?: unknown })
      : {};

  const currentPassword =
    typeof payload.currentPassword === "string" ? payload.currentPassword : "";
  const newPassword = typeof payload.newPassword === "string" ? payload.newPassword : "";

  if (!currentPassword || !newPassword) {
    return NextResponse.json(
      { message: "Enter both your current password and a new password." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  if (newPassword.length < 8 || newPassword.length > 128) {
    return NextResponse.json(
      { message: "New password must be between 8 and 128 characters." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const verified = await verifyAdminCredentials(auth.user.username, currentPassword);
  if (!verified) {
    return NextResponse.json(
      { message: "Current password is incorrect." },
      { status: 401, headers: adminNoStoreHeaders },
    );
  }

  try {
    const passwordHash = await hashAdminPassword(newPassword);
    const { error } = await getSupabaseAdminClient()
      .from("admin_users")
      .upsert(
        {
          username: auth.user.username,
          password_hash: passwordHash,
          role: auth.user.role,
          is_active: true,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "username" },
      );

    if (error) {
      console.error("[Admin password] Update failed:", error.code ?? error.message);
      return NextResponse.json(
        { message: "Unable to update password right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json(
      {
        updated: true,
        message:
          auth.user.source === "env"
            ? "Database password saved. Note: ADMIN_PASSWORD env fallback will still work until removed from server environment variables."
            : "Password updated successfully.",
      },
      { headers: adminNoStoreHeaders },
    );
  } catch (error) {
    console.error(
      "[Admin password] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Admin database is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}
