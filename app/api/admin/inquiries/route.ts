import { NextRequest, NextResponse } from "next/server";
import { adminNoStoreHeaders, requireAdminSession } from "@/lib/admin/http";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { InquiryStatus } from "@/types/inquiry";

const allowedStatuses: InquiryStatus[] = ["new", "contacted", "in_progress", "closed"];

export async function GET(request: NextRequest) {
  const auth = requireAdminSession(request);
  if ("response" in auth) {
    return auth.response;
  }

  const requestedStatus = request.nextUrl.searchParams.get("status");
  if (requestedStatus && !allowedStatuses.includes(requestedStatus as InquiryStatus)) {
    return NextResponse.json(
      { message: "Invalid inquiry status filter." },
      { status: 400, headers: adminNoStoreHeaders },
    );
  }

  try {
    let query = getSupabaseAdminClient()
      .from("project_inquiries")
      .select("id, full_name, phone, email, service_type, budget, project_details, status, created_at, updated_at")
      .order("created_at", { ascending: false })
      .limit(200);

    if (requestedStatus) query = query.eq("status", requestedStatus);

    const { data, error } = await query;
    if (error) {
      console.error("[Admin inquiries] Database query failed:", error.code);
      return NextResponse.json(
        { message: "Unable to load inquiries right now." },
        { status: 500, headers: adminNoStoreHeaders },
      );
    }

    return NextResponse.json({ inquiries: data ?? [] }, { headers: adminNoStoreHeaders });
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
