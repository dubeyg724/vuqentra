import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { WorkHero } from "@/components/work/work-hero";
import { WorkGallery } from "@/components/work/work-gallery";
import { SelectedExperience } from "@/components/work/selected-experience";
import { WorkCta } from "@/components/work/work-cta";
import { ScrollProgressBar } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Our Work & Portfolio | VUQENTRA — Digital Product Studio",
  description:
    "Explore products in development, SaaS platforms, POS software, websites, and illustrative digital concepts engineered by Vuqentra.",
  openGraph: {
    title: "Our Work & Portfolio | VUQENTRA — Digital Product Studio",
    description:
      "Projects that turn ideas into real solutions. Explore Vuqentra's products in development and selected project experience.",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <WorkHero />
        <WorkGallery />
        <SelectedExperience />
        <WorkCta />
      </main>
      <Footer />
    </div>
  );
}
