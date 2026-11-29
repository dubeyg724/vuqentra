import type { Metadata } from "next";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { WorkHero } from "@/components/work/work-hero";
import { WorkGallery } from "@/components/work/work-gallery";
import { WorkCapabilities } from "@/components/work/work-capabilities";
import { WorkCta } from "@/components/work/work-cta";

export const metadata: Metadata = {
  title: "Work & Portfolio | VUQENTRA — Digital Product Engineering Studio",
  description:
    "Explore our portfolio of websites, e-commerce storefronts, SaaS platforms, and custom business applications engineered for real-world impact.",
  openGraph: {
    title: "Work & Portfolio | VUQENTRA — Digital Product Engineering Studio",
    description:
      "Ideas Made Digital. Experiences Made Meaningful. Browse our illustrative digital concepts and software engineering showcases.",
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8] text-[#302B27]">
      <Navbar />
      <main className="flex-1">
        <WorkHero />
        <WorkGallery />
        <WorkCapabilities />
        <WorkCta />
      </main>
      <Footer />
    </div>
  );
}
