import { Navbar } from "@/components/navbar/navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/home/trust-bar";
import { ProductsByVuqentra } from "@/components/home/products-by-vuqentra";
import { Services } from "@/components/sections/Services";
import { HomeWorkShowcase } from "@/components/home/work-showcase";
import { HowVuqentraWorks } from "@/components/home/testimonial";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/footer/footer";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: {
    absolute: "Vuqentra — Custom Software, SaaS, Websites & E-commerce Studio",
  },
  description:
    "Vuqentra designs and builds custom software, SaaS products, WordPress and WooCommerce websites, e-commerce experiences, and business integrations.",
  path: "/",
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ProductsByVuqentra />
        <Services />
        <HomeWorkShowcase />
        <HowVuqentraWorks />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
