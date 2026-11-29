import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/admin/session";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { InquiryStatus } from "@/types/inquiry";

const allowedStatuses: InquiryStatus[] = ["new", "contacted", "in_progress", "closed"];
const noStoreHeaders = { "Cache-Control": "no-store" };

export async function PATCH(
  request: NextRequest,
  context: RouteContext<"/api/admin/inquiries/[id]">,
) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== request.nextUrl.origin) {
    return NextResponse.json(
      { message: "Request origin could not be verified." },
      { status: 403, headers: noStoreHeaders },
    );
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json(
      { message: "Admin sign-in required." },
      { status: 401, headers: noStoreHeaders },
    );
  }

  const { id } = await context.params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json(
      { message: "Invalid inquiry ID." },
      { status: 400, headers: noStoreHeaders },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Choose a valid inquiry status." },
      { status: 400, headers: noStoreHeaders },
    );
  }

  const status = body && typeof body === "object" ? (body as { status?: unknown }).status : null;
  if (typeof status !== "string" || !allowedStatuses.includes(status as InquiryStatus)) {
    return NextResponse.json(
      { message: "Choose a valid inquiry status." },
      { status: 400, headers: noStoreHeaders },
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
          { status: 404, headers: noStoreHeaders },
        );
      }
      console.error("[Admin inquiries] Status update failed:", error?.code);
      return NextResponse.json(
        { message: "Unable to update this inquiry right now." },
        { status: 500, headers: noStoreHeaders },
      );
    }

    return NextResponse.json({ inquiry: data }, { headers: noStoreHeaders });
  } catch (error) {
    console.error(
      "[Admin inquiries] Service configuration error:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return NextResponse.json(
      { message: "Inquiry storage is not configured on this server." },
      { status: 503, headers: noStoreHeaders },
    );
  }
}
