import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ServicesHero } from "@/components/services/services-hero";
import { WebsiteShowcase } from "@/components/services/website-showcase";
import { EcommerceSection } from "@/components/services/ecommerce-section";
import { CustomSoftwareSection } from "@/components/services/custom-software-section";
import { UiUxMobileSection } from "@/components/services/ui-ux-mobile-section";
import { IntegrationsSection } from "@/components/services/integrations-section";
import { DevelopmentProcess } from "@/components/services/development-process";
import { ServicesFaq } from "@/components/services/services-faq";
import { ServicesCta } from "@/components/services/services-cta";

export const metadata: Metadata = {
  title: "Services | VUQENTRA — Digital Product Engineering & Web Development",
  description:
    "From professional business websites and e-commerce stores to custom software, POS systems and scalable SaaS platforms. Discover our digital product engineering services.",
  openGraph: {
    title: "Services | VUQENTRA — Digital Product Engineering & Web Development",
    description:
      "Whether you need a professional business website, an online store or a custom software platform, we bring your ideas to life through thoughtful design and reliable engineering.",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8] text-[#302B27]">
      <Navbar />
      <main className="flex-1">
        <ServicesHero />
        <WebsiteShowcase />
        <EcommerceSection />
        <CustomSoftwareSection />
        <UiUxMobileSection />
        <IntegrationsSection />
        <DevelopmentProcess />
        <ServicesFaq />
        <ServicesCta />
      </main>
      <Footer />
    </div>
  );
}
