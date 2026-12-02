import type { ServiceType } from "@/types/inquiry";

export type ServicePreviewKind =
  | "custom-software"
  | "saas"
  | "wordpress"
  | "ecommerce"
  | "integrations";

export interface ServiceOffering {
  id: string;
  num: string;
  chipLabel: string;
  title: string;
  summary: string;
  selectorGuidance: string;
  deliverables: string[];
  serviceOption: ServiceType;
  previewKind: ServicePreviewKind;
  productNote?: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "custom-software",
    num: "01",
    chipLabel: "Custom Software",
    title: "Custom Software",
    summary:
      "Tailored internal tools, client portals, and operational systems engineered around how your business actually runs.",
    selectorGuidance:
      "Best when off-the-shelf spreadsheets or tools force your team into clunky workarounds.",
    deliverables: [
      "Custom workflows & approvals",
      "Role-based team access",
      "Clean documentation & handover",
    ],
    serviceOption: "Custom Software Development",
    previewKind: "custom-software",
  },
  {
    id: "saas",
    num: "02",
    chipLabel: "SaaS Development",
    title: "SaaS Platforms",
    summary:
      "Reliable multi-tenant web applications built for subscription billing, clean onboarding, and day-to-day customer clarity.",
    selectorGuidance:
      "Best when you are launching or refining a recurring-revenue software product.",
    deliverables: [
      "Accounts, roles & permissions",
      "Subscription pricing & plans",
      "Clear admin & customer views",
    ],
    serviceOption: "SaaS Application Development",
    previewKind: "saas",
    productNote:
      "Informed by our own studio SaaS builds in active development: BookItStays, MyPOS, and CrewTaskFlow.",
  },
  {
    id: "wordpress",
    num: "03",
    chipLabel: "WordPress & WooCommerce",
    title: "WordPress & WooCommerce",
    summary:
      "Flexible, fast websites and WooCommerce storefronts structured so your team can update pages and products effortlessly.",
    selectorGuidance:
      "Best when your team wants independent content publishing or a clean WooCommerce store without plugin bloat.",
    deliverables: [
      "Custom block-based layouts",
      "Simple editorial publishing",
      "Speed & foundational SEO setup",
    ],
    serviceOption: "WordPress & WooCommerce",
    previewKind: "wordpress",
  },
  {
    id: "ecommerce",
    num: "04",
    chipLabel: "E-commerce",
    title: "E-commerce Websites",
    summary:
      "Online storefronts built around clear product discovery, variant filtering, smooth mobile checkout, and order visibility.",
    selectorGuidance:
      "Best when conversion-focused browsing, catalog clarity, and inventory accuracy matter most.",
    deliverables: [
      "Product variations & filters",
      "Smooth mobile-first checkout",
      "Order tracking & status sync",
    ],
    serviceOption: "E-commerce Website & Integrations",
    previewKind: "ecommerce",
  },
  {
    id: "integrations",
    num: "05",
    chipLabel: "Integrations",
    title: "Integrations & Automation",
    summary:
      "Connect payments, shipping providers, WhatsApp alerts, and accounting tools so manual data entry disappears.",
    selectorGuidance:
      "Best when your business tools work fine separately but waste hours moving data by hand.",
    deliverables: [
      "API & webhook synchronization",
      "Automated status handoffs",
      "Error alerts & retry logging",
    ],
    serviceOption: "API Integration & Automation",
    previewKind: "integrations",
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export const SERVICE_PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Brief & Discovery",
    description:
      "We clarify business goals, key workflows, and what an ideal first release needs to solve.",
  },
  {
    num: "02",
    title: "Architecture & Prototype",
    description:
      "Clear screen layouts, data structure, and practical milestones before heavy build work starts.",
  },
  {
    num: "03",
    title: "Iterative Build",
    description:
      "Steady progress checkpoints in clean, tested increments with direct access to the builders.",
  },
  {
    num: "04",
    title: "Launch & Handover",
    description:
      "Smooth production deployment, team walkthroughs, and straightforward post-launch support.",
  },
];

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: ServiceFaqItem[] = [
  {
    question: "How do we know which service fits our project best?",
    answer:
      "You do not need to lock in technical terminology beforehand. Share what your business needs to achieve in plain language, and we will recommend the simplest architecture—whether that is a custom web app, WordPress/WooCommerce, or targeted integrations.",
  },
  {
    question: "Do we own the source code and website assets once completed?",
    answer:
      "Yes. Once agreed project milestones are completed and settled, your business receives full ownership of the bespoke codebase, custom templates, and project repository.",
  },
  {
    question: "Can Vuqentra improve or fix an existing website or software system?",
    answer:
      "Yes. Beyond greenfield builds, we regularly clean up slow WordPress/WooCommerce stores, repair brittle integrations, and extend existing web applications.",
  },
  {
    question: "What information helps you give a realistic scope and estimate?",
    answer:
      "A brief summary of your core workflow, any platforms you already rely on (payments, ERP, WordPress, WhatsApp), and your target timeline is plenty to start a practical conversation.",
  },
];
