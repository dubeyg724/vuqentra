export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  attribution: string;
  mockupType: "property-mgmt" | "restaurant-pos" | "studio-saas" | "business-app";
  highlights: string[];
  featuredColor: string;
}

export const SELECTED_PROJECTS: Project[] = [
  {
    id: "bookitstays",
    title: "BookitStays",
    category: "Property Management SaaS",
    tagline: "End-to-end rental operations and resident lifecycle platform.",
    description:
      "A rental property management platform designed to simplify property operations, resident management, bookings, leases, payments and maintenance.",
    technologies: ["Next.js", "Node.js", "Express", "PostgreSQL", "Prisma"],
    attribution: "Relevant Team Experience • Core Architecture & Engineering",
    mockupType: "property-mgmt",
    highlights: [
      "Automated lease agreements & digital signatures",
      "Resident portal with integrated payment processing",
      "Real-time maintenance triage & vendor dispatching",
      "Multi-property portfolio analytics & occupancy tracking",
    ],
    featuredColor: "#B96545",
  },
  {
    id: "strategybugs",
    title: "StrategyBugs",
    category: "Studio Management SaaS",
    tagline: "Operational clarity for creative studios and service firms.",
    description:
      "A multi-tenant studio management platform designed to streamline business operations, scheduling and payroll workflows.",
    technologies: ["Node.js", "React", "PostgreSQL", "Xero"],
    attribution: "Relevant Team Experience • Multi-Tenant SaaS Development",
    mockupType: "studio-saas",
    highlights: [
      "Multi-tenant resource scheduling and booking calendar",
      "Automated contractor and staff timesheet verification",
      "Direct Xero payroll API workflow integration",
      "Project profitability and milestone tracking",
    ],
    featuredColor: "#302B27",
  },
  {
    id: "quickit",
    title: "Quickit",
    category: "Business Application",
    tagline: "Frictionless internal task execution and team productivity.",
    description:
      "Business application experience. Keep the project description concise until further verified details are available.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    attribution: "Relevant Team Experience • Web Application Engineering",
    mockupType: "business-app",
    highlights: [
      "Intuitive operational task routing and status boards",
      "Role-based access control and departmental separation",
      "Lightweight responsive interfaces for desktop and mobile",
      "Extensible REST API data exchange architecture",
    ],
    featuredColor: "#D5A98C",
  },
];
