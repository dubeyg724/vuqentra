export interface SolutionCategory {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  visualType:
    | "property-management"
    | "pos-operations"
    | "saas-platforms"
    | "scheduling-workforce"
    | "customer-portals"
    | "integrations-automation";
  capabilities: string[];
  deliverables: string[];
  techStack: string[];
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    id: "property-rental-management",
    num: "01",
    title: "Property & Rental Management",
    tagline: "End-to-End Real Estate & Lease Operations",
    description:
      "Digital platforms for managing properties, tenants, bookings, leases, rent collection and maintenance operations.",
    visualType: "property-management",
    capabilities: [
      "Multi-Property Portfolio & Unit Oversight",
      "Digital Lease Agreements & Tenant Onboarding",
      "Automated Rent Invoicing & Direct Payments",
      "Maintenance Dispatch & Contractor Work Orders",
    ],
    deliverables: [
      "Cloud Property Management Dashboard",
      "Automated Rent & Arrears Tracking",
      "Vendor & Maintenance Dispatch Pipeline",
      "Dynamic Occupancy & Yield Analytics",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
  },
  {
    id: "pos-business-operations",
    num: "02",
    title: "POS & Business Operations",
    tagline: "Unified Sales, Inventory & Storefront Engine",
    description:
      "Integrated business systems for billing, inventory, purchasing, sales management and operational reporting.",
    visualType: "pos-operations",
    capabilities: [
      "Touch-Optimized POS & Rapid Split Billing",
      "Real-Time Stock Depletion & Threshold Alerts",
      "Kitchen Display (KDS) & Delivery Aggregator Routing",
      "Supplier Purchase Orders & Batch Receiving",
    ],
    deliverables: [
      "Offline-Resilient POS Web & Hardware Terminal",
      "Multi-Location Inventory Depletion Engine",
      "Live Kitchen Display System (KDS)",
      "Daily Cash & Payment Reconciliation",
    ],
    techStack: ["React", "IndexedDB", "WebSockets", "Go", "Thermal Print APIs"],
  },
  {
    id: "saas-multi-tenant-platforms",
    num: "03",
    title: "SaaS & Multi-Tenant Platforms",
    tagline: "Cloud Architecture Built for Sustainable Scale",
    description:
      "Scalable subscription-based applications with tenant isolation, role-based access and centralized business management.",
    visualType: "saas-platforms",
    capabilities: [
      "Multi-Tenant Database & Schema Isolation",
      "Automated Tier Lifecycle & Metered Billing",
      "Role-Based Access Control (RBAC) & SSO",
      "Centralized Operations & Tenant Provisioning",
    ],
    deliverables: [
      "Commercial SaaS Application Architecture",
      "Stripe Subscription & Invoicing Engine",
      "Audit Logging & Granular Permission Matrix",
      "Tenant Self-Service Provisioning Flow",
    ],
    techStack: ["Next.js", "Docker", "Node.js", "PostgreSQL", "Redis", "Stripe API"],
  },
  {
    id: "scheduling-workforce-management",
    num: "04",
    title: "Scheduling & Workforce Management",
    tagline: "Intelligent Calendars & Staff Allocation",
    description:
      "Smart scheduling systems, recurring tasks, employee workflows, calendars and resource management.",
    visualType: "scheduling-workforce",
    capabilities: [
      "Multi-Resource Timeline & Drag-and-Drop Calendars",
      "Conflict Detection & Automated Shift Balancing",
      "Task Assignment & Status Progression",
      "Timesheet Validation & Payroll Integration",
    ],
    deliverables: [
      "Real-Time Scheduling & Resource Matrix",
      "Employee Shift & Task Management Portals",
      "Automated SMS & Email Appointment Reminders",
      "Payroll & Billable Hours Exporter",
    ],
    techStack: ["React 19", "FullCalendar Core", "Tailwind CSS", "PostgreSQL", "date-fns"],
  },
  {
    id: "customer-resident-portals",
    num: "05",
    title: "Customer & Resident Portals",
    tagline: "Frictionless Self-Service & Engagement",
    description:
      "Intuitive digital experiences that help customers and residents manage services, payments, notifications and requests.",
    visualType: "customer-portals",
    capabilities: [
      "Mobile-First Customer Self-Service Hub",
      "One-Click Digital Invoicing & Payment History",
      "Interactive Support Request & Ticket Tracking",
      "Direct Messaging & Community Announcements",
    ],
    deliverables: [
      "Responsive Customer Web & PWA Portals",
      "Digital Wallet & Card Payment Gateways",
      "Real-Time Service Status Progression",
      "Push Notification & Email Dispatcher",
    ],
    techStack: ["React Native / Web", "PWA", "Tailwind CSS", "Stripe Elements", "WebSockets"],
  },
  {
    id: "integrations-automation",
    num: "06",
    title: "Integrations & Automation",
    tagline: "Ecosystem Connectivity & Event Pipelines",
    description:
      "Connected business ecosystems through payment gateways, accounting software, e-invoicing and third-party API integrations.",
    visualType: "integrations-automation",
    capabilities: [
      "Bi-Directional Accounting Sync (Xero, QuickBooks)",
      "Payment Gateway Webhooks & Settlement Feeds",
      "Event-Driven Background Processing & Queues",
      "Custom REST & GraphQL Middleware Connectors",
    ],
    deliverables: [
      "Automated Webhook Ingestion Engine",
      "Accounting & E-Invoicing Data Bridges",
      "Background Queue Architecture (BullMQ / Redis)",
      "API Reliability & Distributed Health Monitoring",
    ],
    techStack: ["FastAPI / Node.js", "BullMQ", "Redis", "Kafka", "OpenTelemetry"],
  },
];
