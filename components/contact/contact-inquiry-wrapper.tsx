"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { SERVICE_OPTIONS, ServiceType } from "@/types/inquiry";

function isServiceOption(val: string | null): val is ServiceType {
  return Boolean(val && (SERVICE_OPTIONS as readonly string[]).includes(val));
}

export function ContactInquiryWrapper() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const initialService: ServiceType | "" = isServiceOption(serviceParam)
    ? serviceParam
    : "";

  return <InquiryForm key={initialService || "default"} initialService={initialService} rows={4} />;
}
