import { createPageMetadata } from "@/lib/seo";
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

export const metadata = createPageMetadata({
  title: "Business Software Solutions",
  description:
    "Explore business software for property operations, point of sale, e-commerce, and connected workflows, designed around how teams work.",
  path: "/solutions",
});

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
