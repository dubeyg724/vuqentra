import { NextRequest, NextResponse } from "next/server";
import {
  adminNoStoreHeaders,
  isValidUuid,
  requireAdminSession,
} from "@/lib/admin/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { InquiryStatus } from "@/types/inquiry";

const allowedStatuses: InquiryStatus[] = ["new", "contacted", "in_progress", "closed"];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { message: "Invalid inquiry ID." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Choose a valid inquiry status." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  const status = body && typeof body === "object" ? (body as { status?: unknown }).status : null;
  if (typeof status !== "string" || !allowedStatuses.includes(status as InquiryStatus)) {
    return NextResponse.json(
      { message: "Choose a valid inquiry status." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }
  const nextStatus = status as InquiryStatus;

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("project_inquiries")
      .update({ status: nextStatus, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("id, full_name, phone, email, service_type, budget, project_details, status, created_at, updated_at")
      .single();

    if (error || !data) {
      if (error?.code === "PGRST116") {
        return NextResponse.json(
          { message: "Inquiry not found." },
          { status: 404, headers: adminNoStoreHeaders },
        );
      }
      console.error("[Admin inquiries] Status update failed:", error?.code);
      return NextResponse.json(
        { message: "Unable to update this inquiry right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ inquiry: data }, { headers: adminNoStoreHeaders });
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = requireAdminSession(request, { requireSameOrigin: true });
  if ("response" in auth) {
    return auth.response;
  }

  const { id } = await context.params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { message: "Invalid inquiry ID." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    const { data, error } = await getSupabaseAdminClient()
      .from("project_inquiries")
      .delete()
      .eq("id", id)
      .select("id")
      .single();

    if (error || !data) {
      if (error?.code === "PGRST116") {
        return NextResponse.json(
          { message: "Inquiry not found." },
          { status: 404, headers: adminNoStoreHeaders },
        );
      }
      console.error("[Admin inquiries] Delete failed:", error?.code);
      return NextResponse.json(
        { message: "Unable to delete this inquiry right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ deletedId: data.id }, { headers: adminNoStoreHeaders });
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: adminNoStoreHeaders },
    );
  }
}
