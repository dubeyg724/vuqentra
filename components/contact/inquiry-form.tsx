"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, AlertCircle, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  InquiryFormInput,
  InquiryApiResponse,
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

export function InquiryForm() {
  const [formData, setFormData] = useState<InquiryFormInput>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successResponse, setSuccessResponse] = useState<InquiryApiResponse | null>(null);

  // Field change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for field once user starts typing
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (generalError) {
      setGeneralError(null);
    }
  };

  // Client-side pre-validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.full_name.trim() || formData.full_name.trim().length < 2) {
      errors.full_name = "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = formData.phone.replace(/\D/g, "");
    if (!digitsOnly || digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = "Please enter a valid phone or WhatsApp number (7 to 15 digits).";
    }

    if (formData.email && formData.email.trim().length > 0) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!formData.service_type) {
      errors.service_type = "Please select the service required.";
    }

    if (!formData.project_details.trim() || formData.project_details.trim().length < 10) {
      errors.project_details = "Please describe your project requirements (at least 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Form submit handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate triggers
    if (isSubmitting) return;

    setGeneralError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

      // Successful database insertion confirmed by backend
      setSuccessResponse(data);
      setFormData(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setGeneralError(
        "Network connection error. Please verify your internet connection or reach out directly via WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset to submit another inquiry
  const handleReset = () => {
    setSuccessResponse(null);
    setFormData(INITIAL_FORM);
    setFieldErrors({});
    setGeneralError(null);
  };

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {successResponse ? (
          /* Success Confirmation Card (Only shown AFTER database confirms insertion) */
          <motion.div
            key="success-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 sm:p-10 rounded-2xl bg-paper border border-ink-subtle text-espresso-ink space-y-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-sand text-terracotta-accessible flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-terracotta-accessible font-semibold">
                  Inquiry Received
                </div>
                <div className="font-mono text-xs text-ink-muted mt-0.5">
                  Ref: <span className="font-bold text-espresso-ink">{successResponse.referenceId}</span>
                </div>
              </div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-espresso-ink leading-snug">
              Thank you for reaching out to Vuqentra!
            </h3>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {successResponse.message}
            </p>

            <div className="p-4 rounded-xl bg-white border border-ink-subtle space-y-1.5 text-xs text-ink-muted">
              <div className="font-mono font-semibold text-espresso-ink uppercase tracking-wider text-[11px]">
                What happens next
              </div>
              <p>
                Our team will review your project brief and follow up to schedule an initial conversation.
              </p>
              <p className="font-mono text-[11px] text-terracotta-accessible pt-1">
                Prefer WhatsApp? Message +91 91791 76239
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sand hover-bg-terracotta text-espresso-ink font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Submit Another Inquiry</span>
              </button>
            </div>
          </motion.div>
        ) : (
          /* Main Project Inquiry Form */
          <motion.form
            key="inquiry-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 sm:space-y-5"
          >
            {/* Global Error Banner */}
            {generalError && (
              <div className="p-4 rounded-xl bg-paper border border-terracotta-accessible text-terracotta-accessible flex items-start gap-3 text-xs leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{generalError}</span>
              </div>
            )}

            {/* Honeypot field */}
            <div aria-hidden="true" className="hidden opacity-0 pointer-events-none absolute -left-[9999px]">
              <label htmlFor="website_url">Website URL (leave blank)</label>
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

            {/* Row 1: Full Name & Phone/WhatsApp (Required) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="full_name"
                  className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
                >
                  Full Name <span className="text-terracotta-accessible">*</span>
                </label>
                <input
                  id="full_name"
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="e.g. Alexander Wright"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm disabled:opacity-60 ${
                    fieldErrors.full_name ? "border-terracotta-accessible" : ""
                  }`}
                />
                {fieldErrors.full_name && (
                  <p className="text-[11px] text-terracotta-accessible font-mono leading-tight">
                    {fieldErrors.full_name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="phone"
                  className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
                >
                  Phone / WhatsApp <span className="text-terracotta-accessible">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 91791 76239"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm disabled:opacity-60 ${
                    fieldErrors.phone ? "border-terracotta-accessible" : ""
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="text-[11px] text-terracotta-accessible font-mono leading-tight">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Email (Optional) & Service Required (Required) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
                >
                  Email Address <span className="text-ink-muted font-normal">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                  placeholder="alexander@company.com"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm disabled:opacity-60 ${
                    fieldErrors.email ? "border-terracotta-accessible" : ""
                  }`}
                />
                {fieldErrors.email && (
                  <p className="text-[11px] text-terracotta-accessible font-mono leading-tight">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="service_type"
                  className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
                >
                  Service Required <span className="text-terracotta-accessible">*</span>
                </label>
                <div className="relative">
                  <select
                    id="service_type"
                    name="service_type"
                    value={formData.service_type}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm appearance-none disabled:opacity-60 cursor-pointer ${
                      fieldErrors.service_type ? "border-terracotta-accessible" : ""
                    }`}
                  >
                    <option value="" disabled>
                      Select a service capability...
                    </option>
                    {SERVICE_OPTIONS.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted text-xs">
                    ▼
                  </div>
                </div>
                {fieldErrors.service_type && (
                  <p className="text-[11px] text-terracotta-accessible font-mono leading-tight">
                    {fieldErrors.service_type}
                  </p>
                )}
              </div>
            </div>

            {/* Row 3: Estimated Budget (Optional) */}
            <div className="space-y-1.5">
              <label
                htmlFor="budget"
                className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
              >
                Estimated Budget <span className="text-ink-muted font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget || ""}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm appearance-none disabled:opacity-60 cursor-pointer"
                >
                  <option value="">Select an estimated budget range...</option>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted text-xs">
                  ▼
                </div>
              </div>
            </div>

            {/* Row 4: Project Description (Required) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="project_details"
                  className="block font-mono text-[11px] font-semibold tracking-wider uppercase text-espresso-ink"
                >
                  Project Description <span className="text-terracotta-accessible">*</span>
                </label>
                <span className="font-mono text-[10px] text-ink-muted">
                  {formData.project_details.length} / 3000 chars
                </span>
              </div>
              <textarea
                id="project_details"
                name="project_details"
                rows={4}
                value={formData.project_details}
                onChange={handleChange}
                placeholder="Tell us about your project goals, users, workflows, and preferred timeline..."
                disabled={isSubmitting}
                className={`w-full px-4 py-3 rounded-xl hp-field transition-colors text-sm resize-y min-h-[110px] disabled:opacity-60 ${
                  fieldErrors.project_details ? "border-terracotta-accessible" : ""
                }`}
              />
              {fieldErrors.project_details && (
                <p className="text-[11px] text-terracotta-accessible font-mono leading-tight">
                  {fieldErrors.project_details}
                </p>
              )}
            </div>

            {/* Submit Action Pill Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full btn-terracotta font-mono text-xs font-semibold tracking-wider uppercase shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Submitting inquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Project Inquiry</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </div>

            {/* Concise Privacy Notice */}
            <div className="text-center">
              <span className="font-mono text-[11px] text-ink-muted">
                Your inquiry details are kept strictly confidential.
              </span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
