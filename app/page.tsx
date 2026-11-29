import { Navbar } from "@/components/navbar/navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/home/trust-bar";
import { ProductsByVuqentra } from "@/components/home/products-by-vuqentra";
import { Services } from "@/components/sections/Services";
import { HomeWorkShowcase } from "@/components/home/work-showcase";
import { StudioStatement } from "@/components/home/studio-statement";
import { HowVuqentraWorks } from "@/components/home/testimonial";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/footer/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory text-espresso-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ProductsByVuqentra />
        <Services />
        <HomeWorkShowcase />
        <StudioStatement />
        <HowVuqentraWorks />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
