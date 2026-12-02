import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { PrivacyPolicyView } from "@/components/privacy/privacy-policy-view";

export const metadata: Metadata = {
  title: "Privacy Policy | Vuqentra",
  description:
    "How Vuqentra collects, uses, stores, and protects project inquiry details submitted through vuqentra.com.",
  openGraph: {
    title: "Privacy Policy | Vuqentra",
    description:
      "Plain-English studio privacy policy explaining project inquiry collection, retention, security, and contact requests.",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <PrivacyPolicyView />
      </main>
      <Footer />
    </div>
  );
}
