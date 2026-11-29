import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/navbar/navbar";
import { Footer } from "@/components/footer/footer";
import { Container } from "@/components/ui/container";
import { WORK_PROJECTS } from "@/data/work-data";
import { ProjectMockupDispatcher } from "@/components/work/project-mockup-dispatcher";

export function generateStaticParams() {
  return WORK_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | VUQENTRA",
    };
  }

  return {
    title: `${project.title} — ${project.category} | VUQENTRA Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} | VUQENTRA Portfolio Concept`,
      description: project.tagline,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F0E8] text-[#302B27]">
      <Navbar />

      <main className="flex-1">
        {/* Top Breadcrumb & Concept Authenticity Banner */}
        <section className="pt-8 pb-6 bg-[#FAF7F2] border-b border-[#302B27]/8">
          <Container size="wide">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#71645A] hover:text-[#B96545] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Projects</span>
              </Link>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DCCB] text-[#873F30] font-mono text-[10px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
                <span>Illustrative Concept &amp; Prototype • Engineered by Vuqentra</span>
              </div>
            </div>
          </Container>
        </section>

        {/* Project Header Section */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-24 bg-[#F5F0E8]">
          <Container size="wide">
            <div className="space-y-8">
              {/* Meta strip */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#B96545] font-semibold bg-[#B96545]/10 px-3 py-1 rounded-full">
                  {project.badge}
                </span>
                <span className="font-mono text-xs text-[#71645A]">
                  {project.category}
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="max-w-4xl space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal text-[#302B27] tracking-tight leading-[1.08]">
                  {project.title}
                </h1>
                <p className="text-lg sm:text-xl font-sans text-[#873F30] font-medium leading-relaxed">
                  {project.tagline}
                </p>
                <p className="text-sm sm:text-base text-[#71645A] font-sans leading-relaxed max-w-3xl">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-[#71645A] mr-2">Technologies:</span>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#302B27]/10 text-[#302B27]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* Visual Showcase Stage */}
        <section className="py-8 bg-[#FAF7F2] border-y border-[#302B27]/8">
          <Container size="wide">
            <div className="rounded-3xl bg-[#E8DCCB]/40 p-4 sm:p-6 md:p-8 border border-[#302B27]/10 shadow-[0_20px_50px_-15px_rgba(48,43,39,0.08)]">
              <div className="h-[380px] sm:h-[480px] md:h-[540px]">
                <ProjectMockupDispatcher mockupKey={project.mockupKey} />
              </div>
            </div>
          </Container>
        </section>

        {/* Detailed Case Study Breakdown */}
        <section className="py-16 md:py-24 bg-[#F5F0E8]">
          <Container size="wide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Challenge & Solution (7 cols) */}
              <div className="lg:col-span-7 space-y-10">
                {/* Context & Opportunity */}
                <div className="space-y-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#B96545] font-semibold block">
                    01 / THE CONTEXT
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-[#302B27] font-semibold">
                    Domain Background &amp; Opportunity
                  </h3>
                  <p className="text-sm sm:text-base text-[#71645A] leading-relaxed">
                    {project.clientContext}
                  </p>
                </div>

                {/* Challenge Callout */}
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#302B27]/10 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#873F30] font-bold block">
                    Operational &amp; Business Friction
                  </span>
                  <p className="text-xs sm:text-sm text-[#71645A] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* Proposed Solution */}
                <div className="space-y-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#B96545] font-semibold block">
                    02 / THE ARCHITECTURE
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif text-[#302B27] font-semibold">
                    Engineered Solution &amp; Execution
                  </h3>
                  <p className="text-sm sm:text-base text-[#71645A] leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {/* Key Features Checklist */}
                <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#302B27]/10 space-y-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#302B27] font-bold block">
                    Engineered Features
                  </span>
                  <div className="grid grid-cols-1 gap-3">
                    {project.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#302B27]">
                        <CheckCircle2 className="w-4 h-4 text-[#B96545] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Design Direction & Scope (5 cols) */}
              <div className="lg:col-span-5 space-y-8">
                {/* Design Direction Card */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border border-[#302B27]/10 space-y-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#B96545] font-semibold block">
                      DESIGN SYSTEM
                    </span>
                    <h4 className="text-xl font-serif text-[#302B27] font-semibold mt-1">
                      Visual Direction
                    </h4>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] block">
                        Aesthetic Palette
                      </span>
                      <p className="font-medium text-[#302B27] mt-0.5">
                        {project.designDirection.theme}
                      </p>
                      {/* Swatches */}
                      <div className="flex items-center gap-2 mt-2">
                        {project.designDirection.colors.map((c, i) => (
                          <div
                            key={i}
                            className="w-6 h-6 rounded-full border border-[#302B27]/15 shadow-xs"
                            style={{ backgroundColor: c }}
                            title={c}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#302B27]/8">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] block">
                        Typography
                      </span>
                      <p className="font-medium text-[#302B27] mt-0.5">
                        {project.designDirection.typography}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#302B27]/8">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71645A] block">
                        Layout Philosophy
                      </span>
                      <p className="text-[#71645A] mt-0.5 leading-relaxed">
                        {project.designDirection.layoutPhilosophy}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Engineering Deliverables */}
                <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#302B27]/10 space-y-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#71645A] font-semibold block">
                    DELIVERABLES
                  </span>
                  <div className="space-y-2">
                    {project.deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#302B27]">
                        <span className="w-4 h-4 rounded-full bg-[#B96545]/15 text-[#873F30] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Attribution note */}
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#302B27]/8 text-xs text-[#71645A]">
                  <p className="font-mono text-[11px] text-[#873F30] font-semibold mb-1">
                    Authenticity Disclosure
                  </p>
                  <p>
                    This project is an illustrative concept engineered by Vuqentra to demonstrate design,
                    architecture, and frontend execution. No private customer data is used.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Project Specific Inquiry CTA */}
        <section className="py-20 md:py-28 bg-[#302B27] text-[#F5F0E8] relative overflow-hidden select-none">
          <Container size="wide">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D5A98C] font-semibold">
                BUILD A SIMILAR PLATFORM
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F0E8] font-normal leading-tight">
                Interested in building something like{" "}
                <span className="italic text-[#D5A98C]">{project.title}?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#E8DCCB]/80 max-w-xl mx-auto leading-relaxed">
                Whether you need an authoritative website, a high-converting store or an internal business tool,
                we can engineer the right software for your operational needs.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href={`/#contact?service=${encodeURIComponent(project.title)}`}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#B96545] text-[#FFFFFF] text-sm font-semibold hover:bg-[#873F30] transition-colors group"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <a
                  href="https://wa.me/919179176239"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 text-[#F5F0E8] text-sm font-semibold hover:bg-[#FFFFFF]/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D5A98C]" />
                  <span>WhatsApp: +91 91791 76239</span>
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
