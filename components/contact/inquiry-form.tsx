"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Loader2,
  Mail,
  RotateCcw,
  User,
  Wallet,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  InquiryApiResponse,
  InquiryFormInput,
  SERVICE_OPTIONS,
} from "@/types/inquiry";

const INITIAL_FORM: InquiryFormInput = {
  full_name: "",
  phone: "",
  email: "",
  service_type: "",
  budget: "",
  project_details: "",
  website_url: "", // Honeypot
};

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-[10px] bg-[#FBF8F3] border border-[rgba(26,23,21,0.14)] text-[#1A1715] placeholder:text-[#5C544D]/60 text-[13px] transition-colors focus:outline-none focus:bg-white focus:border-[#C85A32] focus:ring-2 focus:ring-[#C85A32]/15 disabled:opacity-60";

export function InquiryForm() {
  const [formData, setFormData] = useState<InquiryFormInput>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<InquiryApiResponse | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (generalError) setGeneralError(null);
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.full_name.trim() || formData.full_name.trim().length < 2) {
      errors.full_name = "Please enter your full name (at least 2 characters).";
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.service_type) {
      errors.service_type = "Please select a project type.";
    }

    if (!formData.project_details.trim() || formData.project_details.trim().length < 10) {
      errors.project_details =
        "Please describe your idea or goals (at least 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setGeneralError(null);
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: InquiryApiResponse = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors) {
          const flatErrors: Record<string, string> = {};
          for (const [key, msgs] of Object.entries(data.errors)) {
            if (msgs.length > 0) flatErrors[key] = msgs[0];
          }
          setFieldErrors(flatErrors);
        }
        setGeneralError(data.message || "Failed to submit project inquiry. Please try again.");
        return;
      }

      setSuccessResponse(data);
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setGeneralError(
        "Network connection error. Please check your connection or message us directly on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessResponse(null);
    setFormData(INITIAL_FORM);
    setFieldErrors({});
    setGeneralError(null);
  };

  if (successResponse) {
    return (
      <div className="p-6 sm:p-8 rounded-xl bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)] text-[#1A1715] space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] text-[#B34A24] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#B34A24]">
              Inquiry Received
            </div>
            <div className="text-xs text-[#5C544D] mt-0.5">
              Ref: <span className="font-semibold text-[#1A1715]">{successResponse.referenceId}</span>
            </div>
          </div>
        </div>

        <h3 className="font-serif text-2xl font-normal text-[#1A1715] leading-snug">
          Thank you for reaching out to Vuqentra.
        </h3>

        <p className="text-sm text-[#5C544D] leading-relaxed">{successResponse.message}</p>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-white border border-[rgba(26,23,21,0.14)] hover:border-[#B34A24] text-[#1A1715] text-xs font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Submit another inquiry</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {generalError && (
        <div className="p-3.5 rounded-[10px] bg-[#F8F4EC] border border-[#B34A24] text-[#B34A24] flex items-start gap-2.5 text-xs leading-relaxed">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{generalError}</span>
        </div>
      )}

      {/* Honeypot */}
      <div
        aria-hidden="true"
        className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
      >
        <label htmlFor="website_url">Website URL</label>
        <input
          id="website_url"
          type="text"
          name="website_url"
          value={formData.website_url || ""}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Row 1: Full Name & Email Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label
            htmlFor="full_name"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1A1715]"
          >
            <User className="w-3.5 h-3.5 text-[#C85A32]" strokeWidth={1.9} />
            <span>Full Name</span>
          </label>
          <input
            id="full_name"
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Enter your name"
            disabled={isSubmitting}
            className={`${INPUT_CLASS} ${fieldErrors.full_name ? "border-[#B34A24]" : ""}`}
          />
          {fieldErrors.full_name && (
            <p className="text-[11px] text-[#B34A24]">{fieldErrors.full_name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1A1715]"
          >
            <Mail className="w-3.5 h-3.5 text-[#C85A32]" strokeWidth={1.9} />
            <span>Email Address</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            disabled={isSubmitting}
            className={`${INPUT_CLASS} ${fieldErrors.email ? "border-[#B34A24]" : ""}`}
          />
          {fieldErrors.email && (
            <p className="text-[11px] text-[#B34A24]">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      {/* Row 2: Project Type & Budget (Optional) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label
            htmlFor="service_type"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1A1715]"
          >
            <Layers className="w-3.5 h-3.5 text-[#C85A32]" strokeWidth={1.9} />
            <span>Project Type</span>
          </label>
          <div className="relative">
            <select
              id="service_type"
              name="service_type"
              value={formData.service_type}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`${INPUT_CLASS} appearance-none cursor-pointer pr-9 ${
                !formData.service_type ? "text-[#5C544D]/75" : ""
              } ${fieldErrors.service_type ? "border-[#B34A24]" : ""}`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICE_OPTIONS.map((svc) => (
                <option key={svc} value={svc} className="text-[#1A1715]">
                  {svc}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C544D]"
              aria-hidden="true"
            />
          </div>
          {fieldErrors.service_type && (
            <p className="text-[11px] text-[#B34A24]">{fieldErrors.service_type}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="budget"
            className="flex items-center gap-1.5 text-xs font-semibold text-[#1A1715]"
          >
            <Wallet className="w-3.5 h-3.5 text-[#C85A32]" strokeWidth={1.9} />
            <span>Budget (Optional)</span>
          </label>
          <div className="relative">
            <select
              id="budget"
              name="budget"
              value={formData.budget || ""}
              onChange={handleChange}
              disabled={isSubmitting}
              className={`${INPUT_CLASS} appearance-none cursor-pointer pr-9 ${
                !formData.budget ? "text-[#5C544D]/75" : ""
              }`}
            >
              <option value="">Select budget range</option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b} className="text-[#1A1715]">
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C544D]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Row 3: Tell us about your project */}
      <div className="space-y-1.5">
        <label htmlFor="project_details" className="block text-xs font-semibold text-[#1A1715]">
          Tell us about your project
        </label>
        <textarea
          id="project_details"
          name="project_details"
          rows={3}
          value={formData.project_details}
          onChange={handleChange}
          placeholder="Describe your idea, requirements, or goals..."
          disabled={isSubmitting}
          className={`${INPUT_CLASS} resize-y min-h-[100px] ${
            fieldErrors.project_details ? "border-[#B34A24]" : ""
          }`}
        />
        {fieldErrors.project_details && (
          <p className="text-[11px] text-[#B34A24]">{fieldErrors.project_details}</p>
        )}
      </div>

      {/* Primary CTA & Confidentiality Line */}
      <div className="pt-1 space-y-2.5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] bg-[#C85A32] hover:bg-[#B34A24] text-white font-sans text-sm font-semibold shadow-xs hover:shadow-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-center text-[11px] text-[#5C544D]">
          Your details are kept strictly confidential.
        </p>
      </div>
    </form>
  );
}
