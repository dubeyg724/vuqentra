export interface IndustryShowcase {
  num: string;
  id: string;
  name: string;
  tagline: string;
  capabilities: string[];
  challenge: string;
  solution: string;
  badge: string;
  mockupType:
    | "restaurant"
    | "realestate"
    | "ecommerce"
    | "professional"
    | "education"
    | "healthcare"
    | "logistics"
    | "saas";
}

export const INDUSTRIES_SERVED: IndustryShowcase[] = [
  {
    num: "01",
    id: "restaurants",
    name: "Restaurants & Hospitality",
    tagline: "Direct guest reservations & synchronized dining operations",
    capabilities: [
      "Restaurant & café websites",
      "Touch & keyboard POS terminals",
      "Direct online ordering portals",
      "Real-time table reservations",
      "Kitchen display & ingredient inventory",
    ],
    challenge:
      "High commission fees from third-party aggregators, fragmented reservation phone calls, and stock loss from untracked kitchen ingredients.",
    solution:
      "A branded direct-order website with commission-free reservations, integrated kitchen display systems, and automated recipe-level inventory deductions.",
    badge: "Hospitality Suite",
    mockupType: "restaurant",
  },
  {
    num: "02",
    id: "realestate",
    name: "Real Estate & Property",
    tagline: "High-resolution property showcases & lease operations",
    capabilities: [
      "Property listing & discovery websites",
      "Rental management platforms",
      "Tenant & resident self-service portals",
      "Viewing appointment scheduling",
      "Maintenance request dispatching",
    ],
    challenge:
      "Scattered tenant communication across phone chats, manual spreadsheets for rent tracking, and delayed resolution of maintenance tickets.",
    solution:
      "A comprehensive property platform featuring interactive floorplan filters, automated rent reminders with digital receipts, and a real-time maintenance ticketing portal.",
    badge: "Property Operations",
    mockupType: "realestate",
  },
  {
    num: "03",
    id: "retail",
    name: "Retail & E-commerce",
    tagline: "Omnichannel catalog synchronization & frictionless checkout",
    capabilities: [
      "Bespoke online storefronts",
      "Multi-variant product catalogs",
      "Real-time warehouse inventory sync",
      "Order processing pipelines",
      "Stripe & UPI payment gateways",
    ],
    challenge:
      "Stock mismatches between physical retail stores and digital storefronts, slow mobile page loads, and high cart abandonment during checkout.",
    solution:
      "A high-speed commerce engine with unified barcode and web inventory synchronization, sub-second product search, and streamlined one-page checkout.",
    badge: "Digital Commerce",
    mockupType: "ecommerce",
  },
  {
    num: "04",
    id: "services",
    name: "Professional Services",
    tagline: "Authoritative brand presences & streamlined client intake",
    capabilities: [
      "Corporate & consulting websites",
      "Client appointment scheduling",
      "Secure client document vaults",
      "Automated proposal workflows",
      "Retainer billing & invoicing",
    ],
    challenge:
      "Time lost to back-and-forth calendar coordination, unorganized email threads with sensitive client attachments, and delayed retainer invoicing.",
    solution:
      "An authoritative corporate presence with integrated client onboarding, self-serve booking slots, secure document exchange, and automated monthly billing.",
    badge: "Consulting & Advisory",
    mockupType: "professional",
  },
  {
    num: "05",
    id: "education",
    name: "Education & Training",
    tagline: "Structured learning portals & student progression tracking",
    capabilities: [
      "Institutional & academy websites",
      "Interactive student portals",
      "Course curriculum management",
      "Assignment submission vaults",
      "Automated certificate generation",
    ],
    challenge:
      "Disjointed video links and course materials, manual student attendance sheets, and lack of visibility into student completion metrics.",
    solution:
      "A centralized learning portal with student progress dashboards, timed curriculum delivery, automated quiz grading, and digital completion badges.",
    badge: "Learning Systems",
    mockupType: "education",
  },
  {
    num: "06",
    id: "healthcare",
    name: "Healthcare & Wellness",
    tagline: "Intuitive patient scheduling & practitioner calendar alignment",
    capabilities: [
      "Clinic & practice websites",
      "Direct patient appointment booking",
      "Practitioner shift calendars",
      "Patient digital intake forms",
      "SMS & WhatsApp appointment alerts",
    ],
    challenge:
      "Overburdened reception desks managing phone appointments, patient no-shows, and illegible paper-based intake questionnaires.",
    solution:
      "A clean, accessible clinic website with instant doctor slot selection, automated WhatsApp reminders, and digital pre-visit intake forms.",
    badge: "Wellness & Practice",
    mockupType: "healthcare",
  },
  {
    num: "07",
    id: "logistics",
    name: "Logistics & Distribution",
    tagline: "Warehouse workflow tracking & dispatch telemetry",
    capabilities: [
      "Fleet & order dispatch consoles",
      "Barcode-compatible inventory tracking",
      "Multi-warehouse stock movements",
      "Automated shipping manifest generation",
      "Operational reporting dashboards",
    ],
    challenge:
      "Manual paper manifests, lost warehouse stock during inter-depot transit, and lack of visibility into shipment fulfillment status.",
    solution:
      "An event-driven warehouse management system with real-time stock scanning, automated dispatch manifests, and live delivery status telemetry.",
    badge: "Supply Chain",
    mockupType: "logistics",
  },
  {
    num: "08",
    id: "startups",
    name: "Startups & SaaS",
    tagline: "Production-ready MVP engineering & scalable multi-tenancy",
    capabilities: [
      "Rapid MVP engineering & launch",
      "Multi-tenant database architectures",
      "Automated Stripe subscription lifecycles",
      "Granular role-based access control (RBAC)",
      "High-throughput REST & WebSocket APIs",
    ],
    challenge:
      "Slow initial development timelines, fragile non-scalable technical prototypes, and difficulty engineering multi-tier subscription billing.",
    solution:
      "Production-grade full-stack architecture built on Next.js, TypeScript, and PostgreSQL with strict tenant database isolation and turnkey subscription billing.",
    badge: "SaaS Architecture",
    mockupType: "saas",
  },
];

export const BUSINESS_SOLUTIONS_LIST = [
  {
    num: "01",
    title: "Business Management Systems",
    summary: "Centralized internal operating platforms replacing manual coordination.",
    features: [
      "Custom operations dashboard",
      "Employee workflow & task routing",
      "Centralized client data vaults",
      "Internal audit & compliance tracking",
    ],
    badge: "Operations Engine",
  },
  {
    num: "02",
    title: "Property Management Systems",
    summary: "Digital platforms for managing properties, leases, rent collection, and repairs.",
    features: [
      "Unit availability & lease ledger",
      "Automated rent collection reminders",
      "Maintenance dispatch tracking",
      "Tenant self-service mobile portal",
    ],
    badge: "Real Estate SaaS",
  },
  {
    num: "03",
    title: "Restaurant POS & Inventory",
    summary: "Integrated retail and hospitality terminals with real-time stock deductions.",
    features: [
      "Fast touch-friendly billing interface",
      "Kitchen display system (KDS)",
      "Recipe-level stock tracking",
      "Thermal receipt & e-bill generation",
    ],
    badge: "Hospitality POS",
  },
  {
    num: "04",
    title: "E-commerce Platforms",
    summary: "Scalable online stores engineered for high conversion and automated fulfillment.",
    features: [
      "Fast, touch-optimized product catalog",
      "Multi-gateway checkout (Cards, UPI)",
      "Automated order dispatch notices",
      "Real-time warehouse stock sync",
    ],
    badge: "Digital Commerce",
  },
  {
    num: "05",
    title: "Customer & Employee Portals",
    summary: "Intuitive self-service portals that give stakeholders direct control.",
    features: [
      "Secure role-based login & SSO",
      "Document downloads & request history",
      "Shift scheduling & task logs",
      "Real-time activity audit streams",
    ],
    badge: "Self-Service",
  },
  {
    num: "06",
    title: "Booking & Scheduling Systems",
    summary: "Automated appointment booking that eliminates back-and-forth coordination.",
    features: [
      "Real-time availability calendar",
      "Multi-staff & multi-room allocation",
      "Automated WhatsApp & Email reminders",
      "Upfront deposit or payment capture",
    ],
    badge: "Calendars",
  },
  {
    num: "07",
    title: "SaaS & Multi-Tenant Platforms",
    summary: "Commercial cloud software platforms built for sustainable subscription scale.",
    features: [
      "Multi-tenant database schema isolation",
      "Automated Stripe billing tiers",
      "Granular team role permissions (RBAC)",
      "Self-serve tenant provisioning",
    ],
    badge: "Cloud Architecture",
  },
  {
    num: "08",
    title: "Workflow Automation Engines",
    summary: "Autonomous pipelines that eliminate error-prone manual data entry.",
    features: [
      "Event-triggered background jobs",
      "Multi-service webhook routing",
      "Scheduled data reconciliation",
      "Bi-directional ERP / CRM synchronization",
    ],
    badge: "Automation",
  },
];

export interface InteractiveDemoCategory {
  id: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string; detail: string }[];
  features: string[];
}

export const INTERACTIVE_DEMOS: InteractiveDemoCategory[] = [
  {
    id: "business",
    name: "Business Management",
    tagline: "OPERATIONS & WORKFLOWS",
    headline: "Centralized internal operating platforms that replace scattered spreadsheets.",
    description:
      "Consolidate team assignments, client communications, pipeline velocity, and internal approvals into a unified, type-safe management console.",
    metrics: [
      { label: "Active Pipelines", value: "24 Workflows", detail: "Automated routing" },
      { label: "Task Cycle Time", value: "-42%", detail: "Faster handoffs" },
      { label: "Data Integrity", value: "100%", detail: "Zero sync drift" },
    ],
    features: [
      "Role-based permission controls",
      "Custom relational business models",
      "Live activity stream & audit logs",
      "Scheduled CSV and PDF exports",
    ],
  },
  {
    id: "pos",
    name: "POS & Inventory",
    tagline: "TERMINALS & STOCK LEDGERS",
    headline: "High-speed billing terminals synchronized with real-time warehouse inventory.",
    description:
      "Designed for the nuance of demanding environments: instant barcode lookups, offline checkout resilience, thermal printing, and recipe-level stock deductions.",
    metrics: [
      { label: "Average Checkout", value: "3.2 sec", detail: "High throughput" },
      { label: "Inventory Accuracy", value: "99.8%", detail: "Real-time ledger" },
      { label: "Offline Resilience", value: "Active", detail: "Local queueing" },
    ],
    features: [
      "Kitchen display system (KDS)",
      "Multi-register reconciliation",
      "Barcode scanning & thermal printing",
      "Low-stock automated reorder alerts",
    ],
  },
  {
    id: "property",
    name: "Property Management",
    tagline: "UNITS & TENANT OPERATIONS",
    headline: "End-to-end leasing platforms for property owners, operators, and residents.",
    description:
      "Track occupancy, automate monthly rent collection notices, dispatch maintenance technicians, and give tenants a polished self-service mobile portal.",
    metrics: [
      { label: "Occupancy Rate", value: "96.4%", detail: "148 Managed Units" },
      { label: "On-Time Rent", value: "98.2%", detail: "Automated reminders" },
      { label: "Repair Resolution", value: "< 24 hrs", detail: "Dispatched tickets" },
    ],
    features: [
      "Interactive unit & floorplan directory",
      "Automated rent receipts & ledger",
      "Resident maintenance request portal",
      "Digital lease document signing",
    ],
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    tagline: "COMMERCE & FULFILLMENT",
    headline: "High-converting online stores engineered for frictionless purchasing.",
    description:
      "Sub-second product catalog search, multi-tiered discount engines, instant checkout via cards and UPI, and automated warehouse fulfillment webhooks.",
    metrics: [
      { label: "Catalog P99", value: "18 ms", detail: "Edge cached" },
      { label: "Cart Completion", value: "+31%", detail: "One-page flow" },
      { label: "Payment Gateways", value: "Multi", detail: "Cards, UPI, NetBanking" },
    ],
    features: [
      "Dynamic product variant selector",
      "Automated stock threshold notices",
      "Order tracking & customer accounts",
      "Direct integration with shipping APIs",
    ],
  },
  {
    id: "saas",
    name: "SaaS Applications",
    tagline: "MULTI-TENANT PLATFORMS",
    headline: "Commercial cloud platforms engineered for sustainable subscription scale.",
    description:
      "Clean database tenant isolation, Stripe billing lifecycles, enterprise role-based access control, and scalable API microservices built for commercial growth.",
    metrics: [
      { label: "Tenants Active", value: "1,240+", detail: "Isolated schemas" },
      { label: "Monthly Run Rate", value: "Tracked", detail: "Stripe Connect" },
      { label: "Platform Uptime", value: "99.98%", detail: "Self-healing AWS" },
    ],
    features: [
      "Tenant schema isolation & RLS",
      "Automated subscription tier metering",
      "Audit logs & telemetry streaming",
      "Self-serve customer onboarding",
    ],
  },
];

export const CONNECTED_SYSTEM_PAIRS = [
  {
    source: "Website",
    destination: "CRM System",
    arrowLabel: "Direct Leads",
    detail: "Inquiries submitted online instantly sync to your pipeline with source attribution.",
  },
  {
    source: "Online Store",
    destination: "Payment Gateway",
    arrowLabel: "Verified Funds",
    detail: "Encrypted webhook verification confirms transactions and unlocks fulfillment queues.",
  },
  {
    source: "POS Terminal",
    destination: "Central Inventory",
    arrowLabel: "Live Stock",
    detail: "Every physical or digital checkout immediately decrements warehouse stock counts.",
  },
  {
    source: "Accounting",
    destination: "Digital Invoicing",
    arrowLabel: "Reconciliation",
    detail: "Completed customer orders generate compliant tax invoices and balance ledgers.",
  },
  {
    source: "Application",
    destination: "Notifications",
    arrowLabel: "Instant Alerts",
    detail: "Event-triggered updates dispatched via WhatsApp, SMS, and transactional email.",
  },
];

export const PROBLEM_SOLUTION_PAIRS = [
  {
    num: "01",
    problem: "Managing business operations manually across spreadsheets.",
    consequence:
      "Data gets lost, team handoffs are delayed, and management lacks accurate real-time visibility.",
    solution: "Custom Business Management Software",
    howItWorks:
      "We build a unified internal operating platform with automated task queues, permission levels, and live dashboards that centralize your business logic.",
  },
  {
    num: "02",
    problem: "Customers cannot purchase your products or services online.",
    consequence:
      "Potential revenue is lost to competitors with frictionless digital storefronts and self-service purchasing.",
    solution: "E-Commerce Website with Secure Checkout",
    howItWorks:
      "We engineer a high-speed online store with intuitive catalog filtering, multi-currency payment gateway integrations (cards, UPI, net banking), and automated order confirmations.",
  },
  {
    num: "03",
    problem: "Property and rental operations are scattered and difficult to manage.",
    consequence:
      "Rent tracking is delayed, tenants call constantly for repairs, and vacant units remain unmarketed.",
    solution: "Property & Rental Management Platform",
    howItWorks:
      "We create a centralized platform where managers track leases, tenants submit repair tickets with photos, and automated reminders collect rent on schedule.",
  },
  {
    num: "04",
    problem: "Business software and third-party tools do not communicate.",
    consequence:
      "Staff waste hours manually re-typing data between systems, creating errors and reconciliation headaches.",
    solution: "API Integrations & Workflow Automation",
    howItWorks:
      "We build secure REST API connectors and webhook listeners that bridge your storefront, accounting ledger, CRM, and fulfillment providers automatically.",
  },
];

export const SOLUTIONS_PROCESS_STEPS = [
  {
    num: "01",
    title: "Understand",
    headline: "Deconstructing your everyday business challenges.",
    description:
      "We interview team leaders, analyze operational bottlenecks, and examine existing spreadsheets or legacy systems to define the exact problem before writing any code.",
    deliverables: ["Process mapping", "Pain-point diagnosis", "Solution scope & objectives"],
  },
  {
    num: "02",
    title: "Plan & Design",
    headline: "Architecting the technical foundation and user experience.",
    description:
      "We model relational database schemas, map API contracts, and craft intuitive user interfaces that make high-density business data effortless to work with.",
    deliverables: ["Interactive UI prototypes", "Database schema blueprint", "Milestone roadmap"],
  },
  {
    num: "03",
    title: "Build & Integrate",
    headline: "Engineering clean, type-safe software and connecting tools.",
    description:
      "Our senior engineers build the solution using modern full-stack frameworks, implementing automated testing, robust access permissions, and connecting third-party APIs.",
    deliverables: ["Full-stack implementation", "API connectors & webhooks", "Quality assurance testing"],
  },
  {
    num: "04",
    title: "Launch & Improve",
    headline: "Deploying to production and supporting ongoing business growth.",
    description:
      "We orchestrate smooth production rollout, configure monitoring and backups, and continuously support your team as user adoption and business requirements expand.",
    deliverables: ["Production deployment", "Team onboarding & documentation", "Ongoing technical support"],
  },
];

export const SOLUTIONS_FAQ = [
  {
    question: "Can you build solutions for my specific industry?",
    answer:
      "Yes. While different industries have unique operational nuances, the underlying technical principles — workflow automation, secure databases, intuitive interfaces, and reliable APIs — are universally applicable. We take the time during discovery to understand your industry's exact workflows and build a solution tailored to your operational realities.",
  },
  {
    question: "Can you create completely custom software?",
    answer:
      "Yes. A significant portion of our work involves building bespoke software platforms engineered from the ground up for proprietary business requirements. This includes custom management portals, billing engines, inventory tracking platforms, and specialized SaaS applications.",
  },
  {
    question: "Can you develop both websites and mobile applications?",
    answer:
      "Yes. We engineer responsive web applications that adapt seamlessly across desktop, tablet, and mobile screens, as well as cross-platform mobile applications for iOS and Android when native hardware capabilities or offline mobile access is required.",
  },
  {
    question: "Can you integrate existing business systems?",
    answer:
      "Yes. We regularly build secure integration middleware connecting websites and software with existing accounting systems (QuickBooks, Xero, Zoho Books), payment processors (Stripe, Razorpay), CRMs (HubSpot, Salesforce), and third-party logistics providers.",
  },
  {
    question: "Can you improve or upgrade existing software?",
    answer:
      "Yes. We can audit legacy codebases, modernize outdated user interfaces, optimize database queries for speed, fix architectural bottlenecks, and migrate applications to modern frameworks like Next.js, Node.js, and PostgreSQL.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer:
      "Yes. We offer continuous maintenance and support packages covering security patches, dependency upgrades, cloud infrastructure monitoring, automated backups, and iterative feature development as your business evolves.",
  },
];
