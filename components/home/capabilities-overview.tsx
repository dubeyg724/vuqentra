import React from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArrowUpRight, Code, Compass, RefreshCw } from "lucide-react";
import Link from "next/link";

export function CapabilitiesOverview() {
  const capabilities = [
    {
      num: "01",
      icon: Code,
      title: "Custom Software Engineering",
      tagline: "Architecture built for mission-critical reliability.",
      description:
        "We build high-performance web applications, distributed backend microservices, resilient APIs, and enterprise cloud solutions designed to handle demanding enterprise workloads.",
      deliverables: [
        "Full-Stack Web & SaaS Platforms",
        "Microservices & Event Mesh",
        "Cloud-Native Infrastructure",
        "API Gateway & Integrations",
      ],
    },
    {
      num: "02",
      icon: Compass,
      title: "Digital Product Engineering",
      tagline: "Bridging strategic vision and frictionless execution.",
      description:
        "From early concept definition to end-to-end product delivery, we craft elegant, art-directed software systems that delight users and drive quantifiable business growth.",
      deliverables: [
        "Art-Directed UI/UX Design Systems",
        "Interactive High-Fidelity Prototypes",
        "Executive Analytics Dashboards",
        "Multi-Platform Mobile Experiences",
      ],
    },
    {
      num: "03",
      icon: RefreshCw,
      title: "Modernization & Scaling",
      tagline: "Transforming technical debt into competitive velocity.",
      description:
        "We refactor legacy platforms into modern, type-safe architectures with zero downtime, continuous integration, hardened security, and sub-millisecond edge response times.",
      deliverables: [
        "Legacy Codebase Refactoring",
        "Cloud & Serverless Migration",
        "Performance & Latency Optimization",
        "Security & SOC2 Compliance Readiness",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F5F0E8]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-[#302B27]/10">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                Engineered with precision. <br />
                <span className="font-normal italic text-[#B96545]">
                  Built for longevity.
                </span>
              </>
            }
            description="We partner with ambitious startups and established enterprises to turn complex technical challenges into competitive advantages."
          />

          <Link
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#B96545] hover:text-[#873F30] transition-colors self-start md:self-end"
          >
            <span>Explore All Capabilities</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 3 Editorial Capability Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.num}
                className="group relative flex flex-col justify-between p-8 rounded-xl bg-white border border-[#302B27]/10 hover:border-[#B96545]/40 hover:shadow-[0_20px_40px_-15px_rgba(48,43,39,0.08)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#302B27]/8">
                    <span className="font-mono text-xs font-semibold text-[#D5A98C] tracking-wider">
                      {cap.num}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-[#E8DCCB]/60 text-[#B96545] flex items-center justify-center group-hover:bg-[#B96545] group-hover:text-[#FFFFFF] transition-colors">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#302B27] group-hover:text-[#B96545] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs font-mono text-[#B96545] font-medium">
                    {cap.tagline}
                  </p>
                  <p className="mt-4 text-sm text-[#71645A] leading-relaxed font-normal">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#302B27]/8">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#71645A] mb-3">
                    Key Deliverables
                  </div>
                  <ul className="space-y-2">
                    {cap.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-xs text-[#302B27]/85 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#B96545]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
