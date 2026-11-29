const assert = require("node:assert");
const { z } = require("zod");

console.log("=================================================");
console.log("▶ VUQENTRA — Project Inquiry Validation Test Suite");
console.log("=================================================\n");

// Constants
const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Website Development",
  "SaaS Application Development",
  "POS & Inventory Software",
  "Property Management Software",
  "Mobile Application Development",
  "API Integration & Automation",
  "Other",
];

const BUDGET_OPTIONS = [
  "Not decided yet",
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
];

// Logic
function normalizePhoneNumber(rawPhone) {
  const trimmed = rawPhone.trim();
  const digitsOnly = trimmed.replace(/\D/g, "");
  const isValid = digitsOnly.length >= 7 && digitsOnly.length <= 15;
  const hasPlus = trimmed.startsWith("+");
  const normalized = hasPlus ? `+${digitsOnly}` : digitsOnly;
  return { normalized, isValid };
}

function sanitizeText(input) {
  return input
    .replace(/\0/g, "")
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .trim();
}

const inquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(100, { message: "Full name must not exceed 100 characters." })
    .transform(sanitizeText),

  phone: z
    .string()
    .trim()
    .min(7, { message: "Please provide a valid phone or WhatsApp number." })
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
    .transform((val) => (val && val.trim().length > 0 ? sanitizeText(val.toLowerCase()) : null)),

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

  website_url: z.string().max(100).optional().or(z.literal("")),
});

// 1. Phone normalization tests
console.log("1. Testing Phone Normalization:");
const p1 = normalizePhoneNumber("+91 91791 76239");
assert.strictEqual(p1.isValid, true);
assert.strictEqual(p1.normalized, "+919179176239");
console.log("  ✓ +91 91791 76239 -> +919179176239 (Valid)");

const p2 = normalizePhoneNumber("9179176239");
assert.strictEqual(p2.isValid, true);
assert.strictEqual(p2.normalized, "9179176239");
console.log("  ✓ 9179176239 -> 9179176239 (Valid)");

const p3 = normalizePhoneNumber("12345");
assert.strictEqual(p3.isValid, false);
console.log("  ✓ 12345 correctly rejected (< 7 digits)");

// 2. Text sanitization
console.log("\n2. Testing Text Sanitization:");
const dirty = "SaaS Platform <script>alert('xss')</script> System\0";
const clean = sanitizeText(dirty);
assert.strictEqual(clean.includes("<script>"), false);
assert.strictEqual(clean.includes("\0"), false);
console.log("  ✓ Malicious tags and null bytes purged cleanly");

// 3. Valid submission
console.log("\n3. Testing Zod Valid Submission:");
const valid = {
  full_name: "Alexander Wright",
  phone: "+91 91791 76239",
  email: "alexander@fathom.studio",
  service_type: "SaaS Application Development",
  budget: "₹1,00,000 – ₹3,00,000",
  project_details: "Looking to architect a multi-tenant rental management software with Stripe billing.",
  website_url: "",
};
const vRes = inquirySchema.safeParse(valid);
assert.strictEqual(vRes.success, true);
console.log("  ✓ Valid submission schema passes with full data integrity");

// 4. Optional fields omitted
console.log("\n4. Testing Optional Fields (Email & Budget left blank):");
const optBlank = {
  full_name: "Priya Sharma",
  phone: "9179176239",
  email: "",
  service_type: "POS & Inventory Software",
  budget: "",
  project_details: "Offline-first restaurant POS with kitchen display terminals.",
};
const optRes = inquirySchema.safeParse(optBlank);
assert.strictEqual(optRes.success, true);
assert.strictEqual(optRes.data.email, null);
assert.strictEqual(optRes.data.budget, null);
console.log("  ✓ Blank email and budget properly converted to null for PostgreSQL");

// 5. Invalid field rejections
console.log("\n5. Testing Invalid Field Rejections:");
const testCases = [
  { name: "Blank name", data: { ...valid, full_name: "   " } },
  { name: "Too short phone", data: { ...valid, phone: "123" } },
  { name: "Invalid service type", data: { ...valid, service_type: "Cryptocurrency Mining" } },
  { name: "Invalid budget", data: { ...valid, budget: "$10,000 USD" } },
  { name: "Invalid email syntax", data: { ...valid, email: "invalid-email-address" } },
  { name: "Too short description", data: { ...valid, project_details: "Hi" } },
];

for (const tc of testCases) {
  const res = inquirySchema.safeParse(tc.data);
  assert.strictEqual(res.success, false);
  console.log(`  ✓ Successfully rejected: ${tc.name}`);
}

console.log("\n=================================================");
console.log("🎉 ALL TESTS PASSED: 100% SUCCESS");
console.log("=================================================\n");
