export const SERVICE_OPTIONS = [
  "Custom Software Development",
  "WordPress & WooCommerce",
  "E-commerce Website & Integrations",
  "Website Development",
  "SaaS Application Development",
  "POS & Inventory Software",
  "Property Management Software",
  "Mobile Application Development",
  "API Integration & Automation",
  "Other",
] as const;

export type ServiceType = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  "Not decided yet",
  "Below ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
] as const;

export type BudgetOption = (typeof BUDGET_OPTIONS)[number];

export type InquiryStatus = "new" | "contacted" | "in_progress" | "closed";

export interface ProjectInquiryRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service_type: string;
  budget: string | null;
  project_details: string;
  status: InquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface InquiryFormInput {
  full_name: string;
  phone?: string;
  email: string;
  service_type: ServiceType | "";
  budget?: BudgetOption | "";
  project_details: string;
  website_url?: string; // Honeypot field
}

export interface InquiryApiResponse {
  success: boolean;
  message: string;
  referenceId?: string;
  errors?: Record<string, string[]>;
}
