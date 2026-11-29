export interface ExperienceCategory {
  id: string;
  num: string;
  tabLabel: string;
  tagline: string;
  headline: string;
  description: string;
  accentColor: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
    change?: string;
  }[];
}

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: "saas-platforms",
    num: "01",
    tabLabel: "SaaS Platforms",
    tagline: "MULTI-TENANT CLOUD ECOSYSTEMS",
    headline: "Scalable SaaS Architecture Designed for Enterprise Velocity",
    description:
      "We architect modern multi-tenant platforms with strict database schema isolation, automated Stripe subscription billing, granular role-based access control, and self-healing cloud infrastructure.",
    accentColor: "#C46849",
    capabilities: [
      {
        title: "Strict Tenant Isolation",
        description: "Zero-leakage database isolation per organization with dynamic connection pooling.",
      },
      {
        title: "Automated Billing & Metering",
        description: "Stripe subscription tiers, automated seat provisioning, and usage-based billing.",
      },
      {
        title: "Enterprise SSO & RBAC",
        description: "SAML 2.0, Okta, Google Workspace SSO with granular permission matrices.",
      },
      {
        title: "Real-Time Telemetry",
        description: "Sub-15ms API response latency with OpenTelemetry distributed tracing.",
      },
    ],
    techStack: ["Next.js", "Go", "PostgreSQL", "Prisma", "Stripe Connect", "Docker"],
    metrics: [
      { label: "Active Tenants", value: "4,180", change: "+24% MoM" },
      { label: "Global Uptime SLA", value: "99.99%", change: "Zero Incidents" },
      { label: "API Query Latency", value: "11.4ms", change: "P99 Response" },
      { label: "Monthly Data Throughput", value: "840 TB", change: "Edge Cached" },
    ],
  },
  {
    id: "pos-business-systems",
    num: "02",
    tabLabel: "POS & Business Systems",
    tagline: "TOUCH-FIRST COMMERCE & OPERATIONS",
    headline: "Resilient Storefront & POS Systems That Never Drop a Sale",
    description:
      "Hardware-connected, touch-optimized point-of-sale platforms engineered for demanding physical venues. Built with offline-first transaction queues, sub-millisecond barcode lookup, thermal printing, and live kitchen dispatch.",
    accentColor: "#873F30",
    capabilities: [
      {
        title: "Touch-First Order Flow",
        description: "Rapid item selection, custom modifiers, split billing, and contactless NFC tap.",
      },
      {
        title: "Offline-First Resilience",
        description: "Zero downtime during internet dropouts via SQLite and IndexedDB sync queues.",
      },
      {
        title: "Live Kitchen Routing (KDS)",
        description: "Sub-second order delivery directly to kitchen display systems and bar terminals.",
      },
      {
        title: "Multi-Store Inventory Depletion",
        description: "Real-time stock deduction, batch recipe tracking, and low-inventory alerts.",
      },
    ],
    techStack: ["React 19", "IndexedDB", "WebSockets", "Go", "WebSerial / HID", "Tailwind CSS"],
    metrics: [
      { label: "Checkout Speed", value: "1.2s", change: "Average Tender" },
      { label: "Offline Queue Capacity", value: "10,000+", change: "Transactions Stored" },
      { label: "Stock Accuracy", value: "99.98%", change: "Real-Time Depletion" },
      { label: "Hardware Peripherals", value: "100%", change: "WebHID Connected" },
    ],
  },
  {
    id: "mobile-applications",
    num: "03",
    tabLabel: "Mobile Applications",
    tagline: "CROSS-PLATFORM NATIVE EXPERIENCES",
    headline: "Frictionless Mobile Products Crafted for Daily Engagement",
    description:
      "Native-quality mobile applications for iOS and Android engineered for 120 FPS fluid micro-interactions, biometric keyless access, offline data synchronization, and frictionless digital wallet payments.",
    accentColor: "#C46849",
    capabilities: [
      {
        title: "120 FPS Fluid Gestures",
        description: "Touch-optimized physics, responsive haptics, and instant optimistic state updates.",
      },
      {
        title: "Biometric Keyless Access",
        description: "FaceID and fingerprint authentication with hardware-secured encrypted tokens.",
      },
      {
        title: "1-Click Digital Payments",
        description: "Native Apple Pay, Google Pay, and localized instant wallet integrations.",
      },
      {
        title: "Real-Time Push Engine",
        description: "Interactive push notifications, service dispatch trackers, and live activity streams.",
      },
    ],
    techStack: ["React Native", "TypeScript", "Tailwind CSS", "Motion", "Capacitor", "WebSockets"],
    metrics: [
      { label: "App Store Crash-Free", value: "99.96%", change: "Industry Benchmark" },
      { label: "Frame Rate", value: "120 FPS", change: "Zero Dropped Frames" },
      { label: "Cold Start Time", value: "480ms", change: "Optimized Bundle" },
      { label: "User Session Rating", value: "4.9 / 5.0", change: "Client Verified" },
    ],
  },
  {
    id: "business-management-tools",
    num: "04",
    tabLabel: "Business Management Tools",
    tagline: "AUTONOMOUS WORKFLOW & RESOURCE ENGINES",
    headline: "Unified Operations Orchestration Across Your Entire Enterprise",
    description:
      "We replace fragmented spreadsheets and manual bottlenecks with intelligent scheduling matrices, kanban task queues, automated background cron workers, and seamless bi-directional ERP accounting connectors.",
    accentColor: "#873F30",
    capabilities: [
      {
        title: "Interactive Resource Matrix",
        description: "Drag-and-drop timeline calendars with shift balancing and automated conflict checks.",
      },
      {
        title: "Autonomous Job Queues",
        description: "Distributed background task workers (BullMQ) processing thousands of daily events.",
      },
      {
        title: "ERP & Accounting Bridges",
        description: "Bi-directional ledger synchronization with Xero, QuickBooks, and custom ERPs.",
      },
      {
        title: "Live Operational Analytics",
        description: "Real-time visibility into workforce utilization, SLA adherence, and team throughput.",
      },
    ],
    techStack: ["Node.js / FastAPI", "BullMQ", "PostgreSQL", "Redis", "FullCalendar Core", "Kafka"],
    metrics: [
      { label: "Weekly Hours Saved", value: "140+ hrs", change: "Per Operation" },
      { label: "Queue Processing Rate", value: "12,000/s", change: "Zero Delay" },
      { label: "Accounting Sync Errors", value: "0.00%", change: "Automated Ledger" },
      { label: "Shift Fill Rate", value: "98.4%", change: "Auto-Balanced" },
    ],
  },
];
