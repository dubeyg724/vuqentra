import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { SolutionsHero } from "@/components/solutions/solutions-hero";
import { IndustriesSection } from "@/components/solutions/industries-section";
import { BusinessSolutionsSection } from "@/components/solutions/business-solutions-section";
import { InteractiveSolutionsDemo } from "@/components/solutions/interactive-solutions-demo";
import { EcosystemSection } from "@/components/solutions/ecosystem-section";
import { HowWeHelpSection } from "@/components/solutions/how-we-help-section";
import { SolutionsProcess } from "@/components/solutions/solutions-process";
import { SolutionsFaq } from "@/components/solutions/solutions-faq";
import { SolutionsCta } from "@/components/solutions/solutions-cta";

export const metadata: Metadata = {
  title: "Solutions | VUQENTRA — Digital Product Engineering & Business Systems",
  description:
    "Explore how Vuqentra's technology capabilities solve real business problems across industries: business management, restaurant POS, property portals, e-commerce, and SaaS platforms.",
  openGraph: {
    title: "Solutions | VUQENTRA — Digital Product Engineering & Business Systems",
    description:
      "Digital solutions for the way your business works. Custom software, connected business ecosystems, and automated platforms engineered for operational scale.",
    type: "website",
  },
};

export default function SolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8] text-[#302B27]">
      <Navbar />
      <main className="flex-1">
        <SolutionsHero />
        <IndustriesSection />
        <BusinessSolutionsSection />
        <InteractiveSolutionsDemo />
        <EcosystemSection />
        <HowWeHelpSection />
        <SolutionsProcess />
        <SolutionsFaq />
        <SolutionsCta />
      </main>
      <Footer />
    </div>
  );
}
