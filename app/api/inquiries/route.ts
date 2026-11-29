import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validations/inquiry";
import { getSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limiter";
import { InquiryApiResponse } from "@/types/inquiry";

// Maximum allowable request body size (64 KB)
const MAX_PAYLOAD_SIZE = 64 * 1024;

export async function POST(req: NextRequest): Promise<NextResponse<InquiryApiResponse>> {
  try {
    // 1. Client IP & Rate Limiting
    const clientIp = getClientIp(req.headers);
    const rateLimit = checkRateLimit(clientIp, 5, 10 * 60 * 1000); // 5 requests per 10 minutes

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: `Too many submission attempts. Please wait ${rateLimit.resetSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateLimit.resetSeconds.toString(),
          },
        }
      );
    }

    // 2. Payload size check
    const contentLength = req.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_PAYLOAD_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload too large. Please shorten your project description.",
        },
        { status: 413 }
      );
    }

    // 3. Parse JSON Body
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON format in request body.",
        },
        { status: 400 }
      );
    }

    // 4. Honeypot check for bots
    if (rawBody && typeof rawBody === "object" && "website_url" in rawBody) {
      const honeypot = (rawBody as { website_url?: unknown }).website_url;
      if (typeof honeypot === "string" && honeypot.trim().length > 0) {
        // Silent success for spam bots — do not insert into DB
        return NextResponse.json(
          {
            success: true,
            message:
              "Thank you for reaching out to Vuqentra! Your project inquiry has been received. We'll review your requirements and get back to you.",
            referenceId: "REF-BOT-TRAPPED",
          },
          { status: 200 }
        );
      }
    }

    // 5. Server-side Validation with Zod
    const validationResult = inquirySchema.safeParse(rawBody);

    if (!validationResult.success) {
      const formattedErrors = validationResult.error.format();
      const fieldErrors: Record<string, string[]> = {};

      for (const [key, val] of Object.entries(formattedErrors)) {
        if (key !== "_errors" && val && "_errors" in val) {
          fieldErrors[key] = (val as { _errors: string[] })._errors;
        }
      }

      return NextResponse.json(
        {
          success: false,
          message: "Validation failed. Please correct the highlighted errors.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    const { full_name, phone, email, service_type, budget, project_details } =
      validationResult.data;

    // 6. Connect to Supabase via server-only admin client
    let supabase;
    try {
      supabase = getSupabaseAdminClient();
    } catch (configError) {
      console.error(
        "[Inquiry API] Configuration error:",
        configError instanceof Error ? configError.message : "Unknown config error"
      );
      return NextResponse.json(
        {
          success: false,
          message:
            "We couldn't send your inquiry right now. Please try again shortly or contact us directly via WhatsApp.",
        },
        { status: 503 }
      );
    }

    // 7. Insert inquiry into Supabase PostgreSQL table
    const { data, error } = await supabase
      .from("project_inquiries")
      .insert({
        full_name,
        phone,
        email,
        service_type,
        budget,
        project_details,
        status: "new",
      })
      .select("id, created_at")
      .single();

    if (error) {
      console.error("[Inquiry API] Database insertion error:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return NextResponse.json(
        {
          success: false,
          message: "Unable to store your inquiry at this moment. Please try again or message via WhatsApp.",
        },
        { status: 500 }
      );
    }

    const referenceId = `VQ-${data.id.slice(0, 8).toUpperCase()}`;

    // 8. Return confirmed success response with reference ID
    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for reaching out to Vuqentra! Your project inquiry has been received. We'll review your requirements and get back to you.",
        referenceId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "[Inquiry API] Unexpected server exception occurred:",
      error instanceof Error ? error.message : error
    );
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
