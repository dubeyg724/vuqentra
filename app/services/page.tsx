import { createPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { StudioCtaBand } from "@/components/ui/studio-cta-band";
import { ServicesEditorialHero } from "@/components/services/services-editorial-hero";
import { ServicesShowcaseList } from "@/components/services/services-showcase-list";
import { ServicesProcessAndFaq } from "@/components/services/services-process-and-faq";
import { SERVICE_FAQS, SERVICE_OFFERINGS } from "@/components/services/services-data";

export const metadata = createPageMetadata({
  title: "Custom Software, WordPress & WooCommerce Services",
  description:
    "Explore Vuqentra services for custom software, SaaS applications, WordPress and WooCommerce websites, e-commerce, and business integrations.",
  path: "/services",
  keywords: [
    "custom business software",
    "SaaS product engineering",
    "WooCommerce development studio",
    "API webhook integration",
  ],
});

export default function ServicesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        provider: { "@id": `${SITE_URL}/#organization` },
        serviceType: SERVICE_OFFERINGS.map((s) => s.title),
        areaServed: "Worldwide",
        name: `${SITE_NAME} Software & Web Development Services`,
      },
      {
        "@type": "FAQPage",
        mainEntity: SERVICE_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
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
