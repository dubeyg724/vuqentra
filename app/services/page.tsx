import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { StudioCtaBand } from "@/components/ui/studio-cta-band";
import { ServicesEditorialHero } from "@/components/services/services-editorial-hero";
import { ServicesShowcaseList } from "@/components/services/services-showcase-list";
import { ServicesProcessAndFaq } from "@/components/services/services-process-and-faq";

export const metadata: Metadata = {
  title: "Services | Vuqentra — Custom Software, SaaS, WordPress & Integrations",
  description:
    "Clear, practical software and website engineering services: custom software, SaaS platforms, WordPress & WooCommerce, e-commerce websites, and workflow integrations.",
  openGraph: {
    title: "Services | Vuqentra — Digital Product & Software Studio",
    description:
      "Practical software built around how your business works. Explore deliverables, workflow process, and start a project brief.",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <ServicesEditorialHero />
        <ServicesShowcaseList />
        <ServicesProcessAndFaq />
        <StudioCtaBand
          eyebrow="Get Started"
          headline={
            <>
              Ready to build software that{" "}
              <span className="italic text-[#D5A98C]">fits your business?</span>
            </>
          }
          description="Share what you are planning and we will follow up with a clear, practical next step."
          ctaLabel="Start a project"
          ctaHref="/contact"
          tone="dark"
        />
      </main>
      <Footer />
    </div>
  );
}
