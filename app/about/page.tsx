import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { StudioCtaBand } from "@/components/ui/studio-cta-band";
import { AboutEditorialHero } from "@/components/about/about-editorial-hero";
import { AboutStudioSections } from "@/components/about/about-studio-sections";

export const metadata: Metadata = {
  title: "About Vuqentra | Independent Digital Product & Software Studio",
  description:
    "Vuqentra is an independent software studio focused on clarity and craft—building custom software, web applications, e-commerce platforms, and original studio products.",
  openGraph: {
    title: "About Vuqentra — Independent Software Studio",
    description:
      "How Vuqentra combines client software delivery and studio product engineering with plain-English clarity and direct collaboration.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <AboutEditorialHero />
        <AboutStudioSections />
        <StudioCtaBand
          eyebrow="Start a Conversation"
          headline={
            <>
              Have a product or system{" "}
              <span className="italic text-[#C85A32]">in mind?</span>
            </>
          }
          description="Tell us what you are building and we will follow up with a clear, honest perspective on next steps."
          ctaLabel="Start a project"
          ctaHref="/contact"
          tone="sand"
        />
      </main>
      <Footer />
    </div>
  );
}
