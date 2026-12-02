import { z } from "zod";
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from "@/types/inquiry";

/**
 * Normalizes phone numbers by stripping formatting characters while preserving leading '+'
 * and ensuring standard digit length (7 to 15 digits).
 */
export function normalizePhoneNumber(rawPhone: string): { normalized: string; isValid: boolean } {
  const trimmed = rawPhone.trim();
  const digitsOnly = trimmed.replace(/\D/g, "");

  // International phone numbers range from 7 to 15 digits according to ITU-T E.164
  const isValid = digitsOnly.length >= 7 && digitsOnly.length <= 15;
  const hasPlus = trimmed.startsWith("+");
  const normalized = hasPlus ? `+${digitsOnly}` : digitsOnly;

  return { normalized, isValid };
}

/**
 * Basic text sanitizer to prevent script injection and strip null bytes
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/\0/g, "") // remove null bytes
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "") // strip explicit script tags
    .trim();
}

export const inquirySchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(2, { message: "Full name must be at least 2 characters." })
      .max(100, { message: "Full name must not exceed 100 characters." })
      .transform(sanitizeText),

    phone: z
      .string()
      .trim()
      .min(1, { message: "Please enter your phone or WhatsApp number." })
      .max(25, { message: "Phone number is too long." })
      .refine((val) => normalizePhoneNumber(val).isValid, {
        message: "Please enter a valid phone or WhatsApp number with 7 to 15 digits.",
      })
      .transform((val) => normalizePhoneNumber(val).normalized),

    email: z
      .string()
      .trim()
      .max(255, { message: "Email address cannot exceed 255 characters." })
      .optional()
      .or(z.literal(""))
      .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: "Please enter a valid email address.",
      })
      .transform((val) =>
        val && val.trim().length > 0 ? sanitizeText(val.toLowerCase()) : null
      ),

    service_type: z.enum(SERVICE_OPTIONS, {
      message: "Please select a valid service from the options.",
    }),

    budget: z
      .enum(BUDGET_OPTIONS, {
        message: "Please select an estimated budget bracket.",
      })
      .optional()
      .or(z.literal(""))
      .transform((val) => (val && val.trim().length > 0 ? val : null)),

    project_details: z
      .string()
      .trim()
      .min(10, { message: "Project description must be at least 10 characters." })
      .max(3000, { message: "Project description must not exceed 3,000 characters." })
      .transform(sanitizeText),

    // Honeypot spam field: must remain empty
    website_url: z.string().max(100).optional().or(z.literal("")),
  });

export type ValidatedInquiryData = z.infer<typeof inquirySchema>;
