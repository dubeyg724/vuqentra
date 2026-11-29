import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPhilosophy } from "@/components/about/about-philosophy";
import { AboutPrinciples } from "@/components/about/about-principles";
import { AboutApproach } from "@/components/about/about-approach";
import { AboutTechnology } from "@/components/about/about-technology";
import { AboutProcess } from "@/components/about/about-process";
import { AboutCTA } from "@/components/about/about-cta";

export const metadata: Metadata = {
  title: "About Us | VUQENTRA — Digital Product Engineering Studio",
  description:
    "Vuqentra is a digital product engineering studio focused on transforming business challenges into thoughtful, practical and scalable software solutions.",
  openGraph: {
    title: "About VUQENTRA — Digital Product Engineering Studio",
    description:
      "We believe technology should move businesses forward. Transforming business challenges into thoughtful, practical and scalable software solutions.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8] text-[#302B27]">
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <AboutPhilosophy />
        <AboutPrinciples />
        <AboutApproach />
        <AboutTechnology />
        <AboutProcess />
        <AboutCTA />
      </main>
      <Footer />
    </div>
  );
}
