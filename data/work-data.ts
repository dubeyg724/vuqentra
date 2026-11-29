export interface WorkProject {
  slug: string;
  title: string;
  category: "Website Design" | "E-commerce" | "SaaS Platform" | "Business Application";
  filterCategory: "Websites" | "E-commerce" | "SaaS Platforms" | "Business Applications" | "UI/UX Concepts";
  secondaryFilters?: ("Websites" | "E-commerce" | "SaaS Platforms" | "Business Applications" | "UI/UX Concepts")[];
  tagline: string;
  description: string;
  projectType: "Design Concept & Prototype" | "Relevant Team Experience";
  attribution: string;
  isConcept: boolean;
  featured: boolean;
  cardSpan: "large" | "medium";
  deviceType: "desktop" | "mobile" | "dual";
  technologies: string[];
  accentColor: string;
  badge: string;
  mockupKey:
    | "restaurant-website"
    | "ecommerce-store"
    | "property-website"
    | "saas-platform"
    | "corporate-website"
    | "pos-application"
    | "portfolio-website"
    | "booking-platform";
  // Detail page specific content
  clientContext: string;
  challenge: string;
  solution: string;
  designDirection: {
    theme: string;
    typography: string;
    layoutPhilosophy: string;
    colors: string[];
  };
  keyFeatures: string[];
  deliverables: string[];
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "restaurant-hospitality-website",
    title: "Aura Trattoria & Dining",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["UI/UX Concepts"],
    tagline: "Direct guest reservations & atmospheric culinary storytelling",
    description:
      "A premium culinary website engineered with immersive editorial photography, live table availability, and commission-free online booking.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Frontend Architecture",
    isConcept: true,
    featured: true,
    cardSpan: "large",
    deviceType: "dual",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "PostgreSQL"],
    accentColor: "#B96545",
    badge: "Hospitality Web",
    mockupKey: "restaurant-website",
    clientContext:
      "Modern fine-dining establishments require direct customer engagement to bypass aggregator commission fees while offering a digital aesthetic as refined as their physical dining room.",
    challenge:
      "High commission fees from third-party booking aggregators, fragmented reservation phone calls during service hours, and a disjointed mobile experience for guests reviewing menus.",
    solution:
      "An editorial digital flagship featuring interactive seasonal tasting menus, direct calendar table booking with instant SMS confirmation, and a touch-optimized mobile cellar list.",
    designDirection: {
      theme: "Warm Tuscan Terracotta & Cream",
      typography: "Playfair Display Serif + Inter Sans",
      layoutPhilosophy: "Generous whitespace, cinematic food photography framing, and unobtrusive reservation interactions.",
      colors: ["#F5F0E8", "#B96545", "#302B27", "#E8DCCB"],
    },
    keyFeatures: [
      "Real-time table slot selection with automated SMS reminders",
      "Interactive seasonal food & wine pairing menu",
      "Private dining inquiry builder with headcount pricing",
      "Sub-second page transitions and responsive mobile ordering",
    ],
    deliverables: [
      "Custom Next.js Frontend",
      "Table Reservation Engine",
      "Interactive Menu CMS",
      "Mobile Responsive Viewports",
    ],
  },
  {
    slug: "artisan-ecommerce-store",
    title: "Maison Terracotta",
    category: "E-commerce",
    filterCategory: "E-commerce",
    secondaryFilters: ["Websites"],
    tagline: "High-converting online store with multi-currency checkout",
    description:
      "An artisanal home goods storefront with sub-second catalog search, curated material stories, and seamless one-page Stripe checkout.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Headless Commerce Blueprint",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS", "TypeScript"],
    accentColor: "#873F30",
    badge: "Digital Commerce",
    mockupKey: "ecommerce-store",
    clientContext:
      "Artisanal homeware and design studios need digital storefronts that emphasize craftsmanship while ensuring conversion rates remain competitive with global retail brands.",
    challenge:
      "Slow catalog loading on mobile networks, multi-step checkout friction resulting in abandoned carts, and disjointed inventory tracking between studio stock and online orders.",
    solution:
      "A headless Next.js commerce store with edge-cached product catalogs, instant cart drawer previews, real-time Stripe payment verification, and automated packaging manifests.",
    designDirection: {
      theme: "Minimalist Editorial Sandstone",
      typography: "Classic Serif Headlines + Monospaced Pricing",
      layoutPhilosophy: "Asymmetrical catalog grids showcasing product textures, micro-interactions for variant swatches, and clean sticky checkout drawers.",
      colors: ["#F5F0E8", "#873F30", "#D5A98C", "#302B27"],
    },
    keyFeatures: [
      "Instant variant switching for sizes, glazes, and finishes",
      "Streamlined single-page checkout supporting Apple Pay & Cards",
      "Automated low-inventory thresholds and stock reservations",
      "Curated visual storytelling collections with shoppable editorial hotspots",
    ],
    deliverables: [
      "Headless Storefront",
      "Stripe Payment Processing",
      "Real-Time Stock Webhooks",
      "Customer Account Vault",
    ],
  },
  {
    slug: "real-estate-property-platform",
    title: "Aura Living Residences",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["UI/UX Concepts"],
    tagline: "High-resolution architectural property discovery & virtual tours",
    description:
      "A luxury residential real estate showcase featuring interactive unit filters, floorplan overlays, and private viewing appointment booking.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Architecture Blueprint",
    isConcept: true,
    featured: true,
    cardSpan: "large",
    deviceType: "dual",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "PostgreSQL"],
    accentColor: "#B96545",
    badge: "Real Estate Web",
    mockupKey: "property-website",
    clientContext:
      "High-end residential developments require digital sales galleries that convey architectural quality and location prestige while qualifying investor leads effectively.",
    challenge:
      "Static PDF brochures failing to engage prospective buyers, untracked agent inquiries, and lack of visual clarity regarding unit availability across towers.",
    solution:
      "An interactive architectural web portal with dynamic floor-by-floor unit exploration, downloadable dimensioned CAD/PDF plans, and integrated viewing appointments.",
    designDirection: {
      theme: "Architectural Warm Gray & Terracotta",
      typography: "Refined Serif + Clean Technical Sans",
      layoutPhilosophy: "Spacious widescreen framing, interactive 3D floorplan selectors, and prominent private consultation CTAs.",
      colors: ["#FAF7F2", "#302B27", "#B96545", "#E8DCCB"],
    },
    keyFeatures: [
      "Interactive tower floor & penthouse availability directory",
      "Dimensioned floorplan viewer with downloadable blueprints",
      "Direct private consultation scheduler with broker allocation",
      "Neighborhood prestige map highlighting nearby transit and cultural hubs",
    ],
    deliverables: [
      "Residential Web Platform",
      "Interactive Unit Directory",
      "Consultation Booking Module",
      "Broker Lead Routing Engine",
    ],
  },
  {
    slug: "saas-management-platform",
    title: "Strata SaaS Operations",
    category: "SaaS Platform",
    filterCategory: "SaaS Platforms",
    secondaryFilters: ["Business Applications"],
    tagline: "Multi-tenant cloud operations console & telemetry stream",
    description:
      "A high-density enterprise dashboard featuring role-based team management, automated recurring billing, and real-time operational telemetry.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Cloud Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Prisma"],
    accentColor: "#302B27",
    badge: "Cloud SaaS",
    mockupKey: "saas-platform",
    clientContext:
      "Modern B2B technology companies require clear operational interfaces that present complex relational data without overwhelming users or slowing down workflows.",
    challenge:
      "Scattered operational metrics across disconnected third-party tools, brittle permission management, and complex multi-seat subscription billing lifecycles.",
    solution:
      "A modular Next.js SaaS console with strict tenant database schema isolation, turnkey role-based access control (RBAC), and automated Stripe billing tiers.",
    designDirection: {
      theme: "Deep Espresso & Soft Terracotta Accents",
      typography: "Technical Sans-Serif + Monospaced Telemetry",
      layoutPhilosophy: "Dense yet breathable dashboard grid, high-contrast metric indicators, and keyboard-navigable command palettes.",
      colors: ["#302B27", "#F5F0E8", "#B96545", "#71645A"],
    },
    keyFeatures: [
      "Multi-tenant database schema isolation with Row Level Security",
      "Automated subscription tier provisioning & billing metering",
      "Granular team role permissions (Admin, Editor, Auditor)",
      "Real-time event logging and CSV / JSON export pipelines",
    ],
    deliverables: [
      "Multi-Tenant Dashboard",
      "Stripe Billing Lifecycle",
      "RBAC Authorization Engine",
      "Audit Log Telemetry Stream",
    ],
  },
  {
    slug: "corporate-business-website",
    title: "Vanguard Capital Advisory",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["UI/UX Concepts"],
    tagline: "Authoritative corporate web presence & client intake system",
    description:
      "An executive advisory corporate website featuring thought leadership publishing, partner bios, and secure confidential client inquiry workflows.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Corporate Web System",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    accentColor: "#71645A",
    badge: "Corporate Web",
    mockupKey: "corporate-website",
    clientContext:
      "Advisory, legal, and financial firms require a digital presence that instills immediate confidence, conveys prestige, and securely handles sensitive prospective client intake.",
    challenge:
      "Outdated corporate designs that fail to demonstrate market authority, unorganized email inquiries with sensitive attachments, and poor search engine visibility.",
    solution:
      "A prestigious editorial corporate presence with structured insight articles, interactive practice area guides, and an encrypted client intake vault.",
    designDirection: {
      theme: "Executive Sand & Warm Espresso",
      typography: "Prestigious Editorial Serif + Crisp Sans",
      layoutPhilosophy: "Balanced asymmetrical sections, generous margins, subtle scroll reveals, and high-legibility typographic hierarchies.",
      colors: ["#F5F0E8", "#302B27", "#71645A", "#E8DCCB"],
    },
    keyFeatures: [
      "Structured practice area overviews with partner attribution",
      "Thought leadership publishing engine with category tagging",
      "Encrypted confidential inquiry form with automatic routing",
      "Fast global loading speeds and clean semantic SEO structure",
    ],
    deliverables: [
      "Corporate Web Architecture",
      "Insights Publishing CMS",
      "Confidential Intake Pipeline",
      "SEO & Performance Optimization",
    ],
  },
  {
    slug: "creative-studio-portfolio",
    title: "Atelier Form & Space",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["UI/UX Concepts"],
    tagline: "Immersive architectural portfolio with kinetic image galleries",
    description:
      "An award-winning editorial portfolio for design studios, featuring fluid cursor interactions, kinetic image galleries, and minimalist typography.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Creative Engineering",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "Motion", "Tailwind CSS"],
    accentColor: "#B96545",
    badge: "Portfolio Web",
    mockupKey: "portfolio-website",
    clientContext:
      "Design studios, interior architects, and creative directors require portfolios that act as proof of their artistic sensibility through fluid motion and unconventional layouts.",
    challenge:
      "Standard grid portfolio templates that feel generic, slow image loading that breaks aesthetic rhythm, and jarring transitions between case studies.",
    solution:
      "A bespoke creative showcase with cursor-driven horizontal showcases, smooth page reveals, image aspect-ratio preserving grids, and refined micro-interactions.",
    designDirection: {
      theme: "Editorial Sand & Terracotta Minimal",
      typography: "Playfair Display Serif + Subtle Monospace Labels",
      layoutPhilosophy: "Dynamic asymmetrical image compositions, fluid scroll momentum, and restrained typographic accents.",
      colors: ["#F5F0E8", "#B96545", "#302B27", "#D5A98C"],
    },
    keyFeatures: [
      "Kinetic image showcase with fluid drag and scroll momentum",
      "Case study deep dive layouts with fullscreen media viewers",
      "Interactive studio inquiry drawer with project scope selector",
      "Optimized WebP asset delivery with responsive image sizing",
    ],
    deliverables: [
      "Creative Portfolio Frontend",
      "Kinetic Motion Timelines",
      "Case Study Media CMS",
      "Interactive Inquiry Drawer",
    ],
  },
  {
    slug: "booking-appointment-platform",
    title: "Solace Wellness Appointments",
    category: "Business Application",
    filterCategory: "Business Applications",
    secondaryFilters: ["Websites"],
    tagline: "Automated practitioner scheduling & self-service client intake",
    description:
      "An intuitive scheduling platform with multi-practitioner calendar sync, pre-visit digital questionnaires, and automated WhatsApp appointment reminders.",
    projectType: "Design Concept & Prototype",
    attribution: "Vuqentra Illustrative Concept & Booking Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Tailwind CSS"],
    accentColor: "#B96545",
    badge: "Booking Platform",
    mockupKey: "booking-platform",
    clientContext:
      "Clinics, wellness studios, and consultants lose significant revenue and staff time to manual appointment coordination, client no-shows, and phone tag.",
    challenge:
      "Reception staff overwhelmed by phone bookings, double-booking errors across staff calendars, and high client no-show rates without automated reminders.",
    solution:
      "A clean self-service booking platform with live practitioner availability, upfront deposit capture, automated WhatsApp notifications, and pre-visit digital intake.",
    designDirection: {
      theme: "Serene Warm Sand & Muted Clay",
      typography: "Warm Serif + Clear Accessible Sans",
      layoutPhilosophy: "Step-by-step progressive disclosure flow (Service ➔ Practitioner ➔ Date ➔ Confirmation), high-contrast calendar slot grid.",
      colors: ["#F5F0E8", "#873F30", "#302B27", "#E8DCCB"],
    },
    keyFeatures: [
      "Real-time calendar slot availability across multiple staff members",
      "Automated WhatsApp and SMS appointment confirmation and reminders",
      "Digital pre-session intake questionnaires that sync directly to client profiles",
      "Upfront appointment deposit payments with refund policy adherence",
    ],
    deliverables: [
      "Self-Service Booking Portal",
      "Practitioner Calendar Sync",
      "WhatsApp Reminder Webhook",
      "Patient Digital Intake Engine",
    ],
  },
];

export const PORTFOLIO_FILTERS = [
  { id: "all", label: "All Work" },
  { id: "Websites", label: "Websites" },
  { id: "E-commerce", label: "E-commerce" },
  { id: "SaaS Platforms", label: "SaaS Platforms" },
  { id: "Business Applications", label: "Business Applications" },
  { id: "UI/UX Concepts", label: "UI/UX Concepts" },
] as const;

export const CAPABILITIES_LIST = [
  {
    num: "01",
    title: "Creative Design",
    description:
      "Editorial aesthetics, visual design systems, bespoke typography, and intuitive user interfaces that elevate brand credibility.",
    link: "/services#design",
  },
  {
    num: "02",
    title: "Web Development",
    description:
      "Modern Next.js websites, headless e-commerce stores, and digital flagships engineered for speed, SEO, and conversions.",
    link: "/services#web",
  },
  {
    num: "03",
    title: "Software Engineering",
    description:
      "Custom business operating platforms, multi-tenant SaaS architectures, POS billing terminals, and robust PostgreSQL schemas.",
    link: "/services#software",
  },
  {
    num: "04",
    title: "Integrations & Automation",
    description:
      "Bi-directional payment pipelines (Stripe, UPI), accounting webhooks (Xero, QuickBooks), and event-driven automation.",
    link: "/services#integrations",
  },
];
