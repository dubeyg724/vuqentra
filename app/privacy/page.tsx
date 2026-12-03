import { createPageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { PrivacyPolicyView } from "@/components/privacy/privacy-policy-view";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how Vuqentra handles project inquiry information, including collection, use, retention, security, and privacy requests.",
  path: "/privacy",
});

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
