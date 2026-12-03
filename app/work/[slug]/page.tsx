import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { Container } from "@/components/ui/container";
import { WORK_PROJECTS, isPreviewableProduct } from "@/data/work-data";
import { ProjectMockupDispatcher } from "@/components/work/project-mockup-dispatcher";
import { ScrollProgressBar } from "@/components/ui/reveal";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

const PREVIEWABLE_PROJECTS = WORK_PROJECTS.filter((project) =>
  isPreviewableProduct(project.slug)
);

export function generateStaticParams() {
  return PREVIEWABLE_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = isPreviewableProduct(slug)
    ? PREVIEWABLE_PROJECTS.find((p) => p.slug === slug)
    : undefined;

  if (!project) {
    return { title: "Project Not Found", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: `${project.title} — ${project.category}`,
    description: project.description,
    path: `/work/${project.slug}`,
    openGraphType: "article",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "stayora") {
    permanentRedirect("/work/bookitstays");
  }

  if (!isPreviewableProduct(slug)) {
    notFound();
  }

  const currentIndex = PREVIEWABLE_PROJECTS.findIndex((p) => p.slug === slug);
  const project = PREVIEWABLE_PROJECTS[currentIndex];

  if (!project) {
    notFound();
  }

  const nextProject =
    PREVIEWABLE_PROJECTS[(currentIndex + 1) % PREVIEWABLE_PROJECTS.length];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: "Web",
    description: project.description,
    url: `${SITE_URL}/work/${project.slug}`,
    creator: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FBF8F3] text-[#1A1715]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1">
        {/* Top Breadcrumb Bar */}
        <section className="py-5 bg-[#F8F4EC] border-b border-[rgba(26,23,21,0.08)]">
          <Container size="wide">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#5C544D] hover:text-[#B34A24] transition-colors no-underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to all projects</span>
              </Link>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] px-3 py-1 text-[11px] font-medium text-[#B34A24]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C85A32]" aria-hidden="true" />
                {project.statusLabel}
              </span>
            </div>
          </Container>
        </section>

        {/* Project Overview Hero */}
        <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 bg-[#FBF8F3]">
          <Container size="wide">
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B34A24]">
                  {project.category}
                </span>
                <span className="text-[#5C544D]/40">&bull;</span>
                <span className="text-xs text-[#5C544D]">{project.attribution}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.025em] text-[#1A1715] leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#B34A24] font-normal leading-relaxed max-w-3xl">
                {project.tagline}
              </p>

              <p className="text-sm sm:text-base text-[#5C544D] leading-relaxed max-w-2xl">
                {project.description}
              </p>

              {/* Technology / Capability Tags */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)] text-xs text-[#1A1715]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Interface Preview Stage */}
        <section className="py-10 sm:py-12 bg-[#F5EFE6] border-y border-[rgba(26,23,21,0.08)]">
          <Container size="wide">
            <div className="rounded-[20px] bg-white border border-[rgba(26,23,21,0.1)] p-4 sm:p-6 shadow-[0_20px_50px_-18px_rgba(26,23,21,0.12)]">
              <div className="h-[340px] sm:h-[440px] lg:h-[500px] overflow-hidden rounded-xl border border-[rgba(26,23,21,0.08)]">
                <ProjectMockupDispatcher mockupKey={project.mockupKey} />
              </div>
            </div>
          </Container>
        </section>

        {/* Case Study Breakdown: Problem, Solution, Features & Implementation */}
        <section className="py-16 sm:py-24 bg-[#FBF8F3]">
          <Container size="wide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column (7 cols): Problem, Solution, Key Features */}
              <div className="lg:col-span-7 space-y-12">
                <div className="space-y-4">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24] block">
                    01 / Business Problem
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1715] font-normal">
                    Context &amp; Operational Friction
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C544D] leading-relaxed">
                    {project.clientContext}
                  </p>
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F4EC] border border-[rgba(26,23,21,0.1)]">
                    <p className="text-xs sm:text-sm text-[#1A1715] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#B34A24] block">
                    02 / Solution
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1715] font-normal">
                    Product Approach &amp; Architecture
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C544D] leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[rgba(26,23,21,0.1)] space-y-4">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#1A1715] block">
                    Key Features
                  </span>
                  <ul className="space-y-3">
                    {project.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#1A1715]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column (5 cols): Visual Direction, Deliverables & Implementation Notes */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-[#F5EFE6] border border-[rgba(26,23,21,0.1)] space-y-5">
                  <div>
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B34A24] block">
                      Design Direction
                    </span>
                    <h3 className="font-serif text-xl text-[#1A1715] mt-1">
                      {project.designDirection.theme}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.designDirection.colors.map((color) => (
                      <span
                        key={color}
                        className="w-6 h-6 rounded-full border border-[rgba(26,23,21,0.16)]"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[rgba(26,23,21,0.1)] space-y-1 text-xs">
                    <div className="uppercase tracking-wider text-[#5C544D]">Typography</div>
                    <div className="font-medium text-[#1A1715]">
                      {project.designDirection.typography}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[rgba(26,23,21,0.1)] space-y-1 text-xs">
                    <div className="uppercase tracking-wider text-[#5C544D]">Layout</div>
                    <p className="text-[#5C544D] leading-relaxed">
                      {project.designDirection.layoutPhilosophy}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[rgba(26,23,21,0.1)] space-y-4">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#5C544D] block">
                    Scope &amp; Deliverables
                  </span>
                  <div className="space-y-2.5">
                    {project.deliverables.map((deliv) => (
                      <div key={deliv} className="flex items-center gap-2.5 text-xs text-[#1A1715]">
                        <span className="w-4 h-4 rounded-full bg-[#C85A32]/15 text-[#B34A24] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#F8F4EC] border border-[rgba(26,23,21,0.08)] space-y-2 text-xs text-[#5C544D]">
                  <div className="font-semibold uppercase tracking-wider text-[#B34A24]">
                    Implementation Notes
                  </div>
                  <ul className="space-y-1.5 leading-relaxed">
                    {project.implementationNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Next Project & Compact Inquiry Strip */}
        <section className="py-16 sm:py-20 bg-[#1A1715] text-[#FBF8F3] border-t border-white/10">
          <Container size="wide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#D5A98C]">
                  Have a project in mind?
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#FBF8F3]">
                  Interested in building something like{" "}
                  <span className="italic text-[#D5A98C]">{project.title}?</span>
                </h2>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#C85A32] hover:bg-[#B34A24] text-white text-sm font-semibold transition-colors no-underline"
                >
                  <span>Discuss a project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href={`/work/${nextProject.slug}`}
                  className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-[10px] bg-white/[0.06] border border-white/15 hover:border-[#D5A98C] text-[#FBF8F3] text-sm font-medium transition-colors no-underline"
                >
                  <span>Next: {nextProject.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
