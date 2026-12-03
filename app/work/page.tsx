import { createPageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { WorkHero } from "@/components/work/work-hero";
import { WorkGallery } from "@/components/work/work-gallery";
import { SelectedExperience } from "@/components/work/selected-experience";
import { WorkCta } from "@/components/work/work-cta";
import { ScrollProgressBar } from "@/components/ui/reveal";

export const metadata = createPageMetadata({
  title: "Work & Product Portfolio",
  description:
    "Explore Vuqentra products in development, illustrative software and website concepts, and selected team experience across SaaS, POS, and business applications.",
  path: "/work",
});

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
