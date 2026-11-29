export interface WebsiteCategory {
  num: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  mockupType:
    | "corporate"
    | "wordpress"
    | "ecommerce"
    | "restaurant"
    | "realestate"
    | "portfolio"
    | "booking"
    | "custom";
}

export const WEBSITE_CATEGORIES: WebsiteCategory[] = [
  {
    num: "01",
    id: "corporate",
    title: "Business & Corporate Websites",
    tagline: "Authoritative digital presence for growing enterprises",
    description:
      "Professional websites for companies, agencies, consultants and service providers designed to establish credibility, communicate value propositions, and drive qualified inquiries.",
    deliverables: [
      "Brand-aligned bespoke design system",
      "Executive leadership & service showcase pages",
      "Lead generation & inquiry funnels",
      "Fast, SEO-optimized responsive architecture",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    mockupType: "corporate",
  },
  {
    num: "02",
    id: "wordpress",
    title: "WordPress Websites",
    tagline: "Empowering internal teams with content-driven autonomy",
    description:
      "Flexible WordPress websites for business, publishing, service providers and content-driven brands with customized Gutenberg blocks, clean themes, and easy editorial publishing.",
    deliverables: [
      "Custom block-based theme architecture",
      "Intuitive content editor for marketing teams",
      "Speed optimization & caching configuration",
      "Security hardening & automated backups",
    ],
    techStack: ["WordPress", "PHP", "MySQL", "Tailwind / CSS"],
    mockupType: "wordpress",
  },
  {
    num: "03",
    id: "ecommerce",
    title: "E-commerce & Online Stores",
    tagline: "Seamless shopping experiences engineered to convert",
    description:
      "Online shopping experiences with product catalogs, shopping carts, checkout and payment integration designed for high conversion, fast page loads, and mobile purchasing ease.",
    deliverables: [
      "High-converting product catalog & filters",
      "Frictionless cart & multi-step checkout",
      "Automated payment gateway & order routing",
      "Inventory tracking & customer account portals",
    ],
    techStack: ["WooCommerce", "Next.js Commerce", "Stripe", "PostgreSQL"],
    mockupType: "ecommerce",
  },
  {
    num: "04",
    id: "restaurant",
    title: "Restaurant & Hospitality Websites",
    tagline: "Immersive culinary presentation & instant table reservations",
    description:
      "Restaurant, café, hotel and hospitality websites with interactive digital menus, direct booking, location maps, and inquiry experiences that welcome guests before they arrive.",
    deliverables: [
      "Art-directed seasonal digital menus",
      "Direct table reservation & inquiry flows",
      "Mobile-first location, hours & directions",
      "Event hosting & private dining request forms",
    ],
    techStack: ["Next.js", "Tailwind CSS", "OpenTable / Resy API"],
    mockupType: "restaurant",
  },
  {
    num: "05",
    id: "realestate",
    title: "Real Estate & Property Websites",
    tagline: "Interactive property showcases with advanced filter criteria",
    description:
      "Property listings, search experiences, property inquiry forms and real estate portals built to showcase architectural spaces with high-res galleries and floorplans.",
    deliverables: [
      "Property search with price, beds & location filters",
      "High-resolution interactive floorplan & photo galleries",
      "Direct agent inquiry & viewing booking forms",
      "Neighborhood guides & transit connectivity maps",
    ],
    techStack: ["Next.js", "PostgreSQL", "Tailwind CSS", "Mapbox"],
    mockupType: "realestate",
  },
  {
    num: "06",
    id: "portfolio",
    title: "Portfolio & Personal Websites",
    tagline: "Distinguished showcases for visionary practitioners",
    description:
      "Creative portfolios, professional profiles and personal brand websites engineered with bespoke typography, smooth transitions, and gallery-grade visual presentation.",
    deliverables: [
      "Editorial case study presentation layouts",
      "Smooth scroll transitions & image zoom modals",
      "Curated work archives with category tagging",
      "Direct contact & press inquiry channels",
    ],
    techStack: ["Next.js", "Motion", "Tailwind CSS"],
    mockupType: "portfolio",
  },
  {
    num: "07",
    id: "booking",
    title: "Booking & Appointment Websites",
    tagline: "Effortless calendar scheduling & automated confirmations",
    description:
      "Appointment scheduling, service booking, calendars and reservation experiences that eliminate back-and-forth communication and automate client scheduling.",
    deliverables: [
      "Real-time calendar slot availability picker",
      "Multi-staff & multi-location booking support",
      "Automated WhatsApp / Email confirmations & reminders",
      "Upfront deposit or payment integration",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Google Calendar API"],
    mockupType: "booking",
  },
  {
    num: "08",
    id: "custom",
    title: "Custom Websites & Web Applications",
    tagline: "Bespoke digital engines built for unique operational workflows",
    description:
      "Tailor-made websites and interactive web applications designed around specific business requirements, custom calculators, internal portals, and proprietary logic.",
    deliverables: [
      "Tailor-made reactive application logic",
      "Role-based access control & user permissions",
      "Custom database models & background tasks",
      "Scalable cloud deployment architecture",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Node.js"],
    mockupType: "custom",
  },
];

export const ECOMMERCE_CAPABILITIES = [
  {
    title: "WooCommerce Development",
    desc: "Custom WordPress-powered e-commerce stores tailored to your exact catalog, shipping rules, and branding.",
  },
  {
    title: "Custom E-commerce Websites",
    desc: "Bespoke headless storefronts with ultra-fast page transitions and tailored checkout pipelines.",
  },
  {
    title: "Product Catalog Management",
    desc: "Structured product variants, multi-tiered categories, dynamic inventory indicators, and bulk import/export.",
  },
  {
    title: "Shopping Cart & Checkout",
    desc: "Optimized one-page and accordion checkout flows designed to minimize cart abandonment.",
  },
  {
    title: "Payment Gateway Integration",
    desc: "Secure multi-currency payment processing via Stripe, Razorpay, UPI, cards, and net banking.",
  },
  {
    title: "Order & Inventory Management",
    desc: "Automated order status tracking, stock synchronization, shipping labels, and customer notifications.",
  },
  {
    title: "Responsive Shopping Experiences",
    desc: "Touch-optimized mobile commerce interfaces designed for frictionless thumbs-only purchasing.",
  },
];

export const CUSTOM_SOFTWARE_CAPABILITIES = [
  {
    title: "SaaS Platforms",
    desc: "Multi-tenant cloud applications with subscription tiers, automated billing, and workspace isolation.",
    badge: "Cloud SaaS",
  },
  {
    title: "Multi-Tenant Applications",
    desc: "Strict database schema or row-level tenant isolation, audit logging, and team member role permissions.",
    badge: "Enterprise RBAC",
  },
  {
    title: "Point-of-Sale (POS) Systems",
    desc: "Fast, keyboard or touch-friendly billing terminals with offline synchronization and receipt printing.",
    badge: "Retail & Dining",
  },
  {
    title: "Inventory & Purchasing Systems",
    desc: "Real-time stock ledger, purchase order approvals, multi-warehouse tracking, and threshold alerts.",
    badge: "Operations",
  },
  {
    title: "Business Management Software",
    desc: "Centralized internal operating systems replacing error-prone spreadsheets with automated pipelines.",
    badge: "Workflows",
  },
  {
    title: "Customer & Employee Portals",
    desc: "Self-service client dashboards, document vaults, task boards, and employee shift schedules.",
    badge: "Portals",
  },
  {
    title: "Custom Analytics Dashboards",
    desc: "Live operational telemetry, revenue velocity charts, and customizable visual reporting filters.",
    badge: "Telemetry",
  },
];

export const UI_UX_MOBILE_CAPABILITIES = [
  {
    title: "UI/UX Product Design",
    desc: "User journey mapping, low-fidelity wireframing, high-fidelity prototypes, and design systems.",
  },
  {
    title: "Web Application Interfaces",
    desc: "High-density data tables, modal drawers, keyboard shortcuts, and responsive desktop interfaces.",
  },
  {
    title: "Mobile Application Development",
    desc: "Fluid cross-platform iOS and Android apps engineered for sub-second responses and touch precision.",
  },
  {
    title: "Customer-Facing Applications",
    desc: "Intuitive self-service apps that allow your clients to track orders, manage bookings, and make payments.",
  },
  {
    title: "Internal Admin Dashboards",
    desc: "Dense, efficient control panels for managers and support operators with granular audit controls.",
  },
  {
    title: "Responsive Application Design",
    desc: "Continuous layout adaptation ensuring identical efficiency across desktop monitors, tablets, and phones.",
  },
];

export const INTEGRATIONS_LIST = [
  {
    title: "Payment Gateway Integration",
    desc: "Stripe, Razorpay, UPI, PayPal, and international multi-currency gateways with instant webhook verification.",
    category: "Payments",
  },
  {
    title: "Accounting Integrations",
    desc: "Bi-directional ledger synchronization with QuickBooks, Xero, Zoho Books, and Tally for automated reconciliation.",
    category: "Finance",
  },
  {
    title: "REST API Development",
    desc: "Secure, versioned REST and GraphQL endpoints with OpenAPI specifications, authentication, and rate limiting.",
    category: "Architecture",
  },
  {
    title: "Third-Party Integrations",
    desc: "CRM systems (HubSpot, Salesforce), ERPs, customer support desks, and marketing automation pipelines.",
    category: "Connectivity",
  },
  {
    title: "E-Invoicing & GST Integrations",
    desc: "Compliant automated invoice generation, IRN creation, QR code signing, and digital tax filings.",
    category: "Compliance",
  },
  {
    title: "Workflow Automation Engines",
    desc: "Automated event-triggered pipelines replacing repetitive manual staff coordination.",
    category: "Automation",
  },
  {
    title: "Notification & Alert Systems",
    desc: "Transactional alerts via WhatsApp Business API, SMS gateways, transactional emails, and push notifications.",
    category: "Messaging",
  },
];

export const DEVELOPMENT_PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    tagline: "Understanding your business goals, target audience, and operational constraints.",
    description:
      "We begin by examining your industry context, existing workflows, brand positioning, and user expectations to define the exact problem space before writing code.",
    deliverables: [
      "Requirements gathering & scope alignment",
      "Competitor & user journey review",
      "Technology recommendations",
    ],
  },
  {
    num: "02",
    title: "Plan & Design",
    tagline: "Architecting the technical foundation and crafting intuitive visual experiences.",
    description:
      "Our team develops wireframes, interactive UI mockups, database schemas, and system architecture blueprints, ensuring every screen and API endpoint is purposefully designed.",
    deliverables: [
      "Interactive UI/UX design mockups",
      "Database schema & API contracts",
      "Milestone breakdown & project schedule",
    ],
  },
  {
    num: "03",
    title: "Develop & Test",
    tagline: "Engineering clean, type-safe code with automated testing and continuous review.",
    description:
      "We build using modern full-stack frameworks, implementing responsive frontends, secure backends, and integration middleware with regular milestone demonstrations.",
    deliverables: [
      "Type-safe frontend & backend implementation",
      "Quality assurance & cross-browser testing",
      "Performance & security audit",
    ],
  },
  {
    num: "04",
    title: "Launch & Support",
    tagline: "Deploying to production infrastructure with monitoring and ongoing support.",
    description:
      "We handle production domain configuration, SSL certification, cloud provisioning, and provide ongoing technical maintenance as your business requirements expand.",
    deliverables: [
      "Zero-downtime production deployment",
      "DNS, SSL & cloud server configuration",
      "Ongoing maintenance & advisory support",
    ],
  },
];

export const SERVICES_FAQ = [
  {
    question: "How much does a website cost?",
    answer:
      "Website investment depends on your specific scope, features, and technical architecture. A focused corporate or portfolio website has different requirements than a multi-product e-commerce store or a bespoke custom web platform. During our initial discovery conversation, we review your objectives and provide a clear, transparent proposal tailored to your business needs.",
  },
  {
    question: "Do you develop WordPress websites?",
    answer:
      "Yes. We design and develop custom WordPress websites that are tailored to your brand identity, fast, and easy for your internal marketing team to manage. We build custom block-based themes rather than using bloated off-the-shelf templates, ensuring superior performance, clean code, and robust security.",
  },
  {
    question: "Can you build an e-commerce website?",
    answer:
      "Yes. We develop complete online stores using WooCommerce and custom e-commerce architectures. This includes product catalog management, shopping carts, secure checkout, payment gateway integrations (cards, UPI, net banking), automated order confirmation emails, and inventory tracking.",
  },
  {
    question: "Can you develop a completely custom website?",
    answer:
      "Yes. In addition to content-driven sites, we engineer tailor-made websites and custom web applications with bespoke business logic, user logins, interactive calculators, databases, and third-party API integrations designed specifically around your operational requirements.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. We offer ongoing maintenance and support packages covering security updates, dependency patches, cloud server monitoring, database backups, minor content updates, and continuous performance optimization to keep your digital platform running smoothly.",
  },
  {
    question: "Can you integrate payment gateways?",
    answer:
      "Yes. We integrate industry-standard payment gateways including Stripe, Razorpay, PayPal, and regional payment providers. We support one-time purchases, recurring subscription billing, UPI instant transfers, digital wallets, and automated webhook reconciliation.",
  },
  {
    question: "How long does website development take?",
    answer:
      "Project timelines vary based on scope and complexity. A focused corporate or portfolio website typically takes 2 to 4 weeks, an e-commerce store with catalog setup usually takes 4 to 8 weeks, while custom software or SaaS platforms may take 8 to 14 weeks. We establish a clear milestone roadmap during our planning phase.",
  },
  {
    question: "Can you upgrade an existing website?",
    answer:
      "Yes. We can modernize legacy websites by redesigning outdated interfaces, migrating to modern frameworks like Next.js or fresh WordPress builds, improving mobile responsiveness, boosting page load speeds, and fixing underlying security vulnerabilities.",
  },
];
