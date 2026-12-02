export type WorkFilterKey =
  | "all"
  | "SaaS Platforms"
  | "Business Applications"
  | "POS & Retail"
  | "Websites"
  | "Concepts";

export type WorkProjectStatus =
  | "In development"
  | "Team Experience"
  | "Illustrative Concept";

export interface WorkProject {
  slug: string;
  title: string;
  category: string;
  filterCategory: Exclude<WorkFilterKey, "all">;
  secondaryFilters?: Exclude<WorkFilterKey, "all">[];
  archiveSection: "main" | "experience" | "concept";
  statusLabel: WorkProjectStatus;
  tagline: string;
  description: string;
  projectType: string;
  attribution: string;
  isConcept: boolean;
  featured: boolean;
  cardSpan: "large" | "medium";
  deviceType: "laptop" | "tablet" | "window" | "desktop" | "mobile" | "dual";
  technologies: string[];
  accentColor: string;
  badge: string;
  mockupKey:
    | "stayora-laptop"
    | "mypos-tablet"
    | "crewtaskflow-board"
    | "squadora-analytics"
    | "restaurant-pos-counter"
    | "business-directory"
    | "wedding-venue"
    | "restaurant-website"
    | "ecommerce-store"
    | "property-website"
    | "saas-platform"
    | "corporate-website"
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
  implementationNotes: string[];
}

export const PREVIEWABLE_PRODUCT_SLUGS = [
  "bookitstays",
  "mypos",
  "crewtaskflow",
  "squadora",
] as const;

export function isPreviewableProduct(slug: string): boolean {
  return (PREVIEWABLE_PRODUCT_SLUGS as readonly string[]).includes(slug);
}

export const WORK_PROJECTS: WorkProject[] = [
  /* ========================================================================
     MAIN PROJECT ARCHIVE (4 Products Currently In Development)
     ======================================================================== */
  {
    slug: "bookitstays",
    title: "BookItStays",
    category: "Rental Property Management SaaS",
    filterCategory: "SaaS Platforms",
    secondaryFilters: ["Business Applications"],
    archiveSection: "main",
    statusLabel: "In development",
    tagline:
      "Rental property management for PGs, hostels, co-living, and student housing.",
    description:
      "Rental property management for PGs, hostels, co-living, and student housing.",
    projectType: "Product in Development",
    attribution: "Vuqentra Product Studio • In development",
    isConcept: false,
    featured: true,
    cardSpan: "large",
    deviceType: "laptop",
    technologies: [
      "Multi-Property Ledger",
      "Resident Portal",
      "Digital Leases",
      "Maintenance Triage",
    ],
    accentColor: "#C85A32",
    badge: "Property SaaS",
    mockupKey: "stayora-laptop",
    clientContext:
      "PGs, hostels, co-living operators, and student housing managers often rely on fragmented spreadsheets and manual messaging to coordinate room availability, tenant onboarding, monthly rent tracking, and maintenance requests.",
    challenge:
      "Manual bed and room allocation, delayed rent reconciliation, paper lease tracking, and scattered maintenance issues across multiple properties.",
    solution:
      "A unified property operations dashboard bringing together properties, residents, leases, payments, and maintenance workflows into one calm interface.",
    designDirection: {
      theme: "Warm Ivory & Terracotta Operational Console",
      typography: "Editorial Serif Titles + Inter UI Typography",
      layoutPhilosophy:
        "Clear sidebar navigation, high-legibility occupancy cards, and chronological activity feeds built for daily operational speed.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Property, room, and bed allocation overview",
      "Resident directory and onboarding lifecycle tracking",
      "Structured lease records and renewal reminders",
      "Rent payment ledger and maintenance ticket triage",
    ],
    deliverables: [
      "Property Operations Dashboard",
      "Resident & Lease Workflows",
      "Payment Ledger Module",
      "Maintenance Triage Queue",
    ],
    implementationNotes: [
      "Product is currently in active development — launch timeline and public pricing pending confirmation.",
      "Built around multi-property operational roles and clean relational data modeling.",
    ],
  },
  {
    slug: "mypos",
    title: "MyPOS",
    category: "Point of Sale",
    filterCategory: "POS & Retail",
    secondaryFilters: ["Business Applications"],
    archiveSection: "main",
    statusLabel: "In development",
    tagline:
      "A modern POS solution for restaurants and retail businesses with billing, inventory, and operations.",
    description:
      "A modern POS solution for restaurants and retail businesses with billing, inventory, and operations.",
    projectType: "Product in Development",
    attribution: "Vuqentra Product Studio • In development",
    isConcept: false,
    featured: true,
    cardSpan: "medium",
    deviceType: "tablet",
    technologies: ["Touch Billing", "Order Queue", "Inventory Sync", "Split Payments"],
    accentColor: "#C85A32",
    badge: "POS & Retail",
    mockupKey: "mypos-tablet",
    clientContext:
      "Restaurants, cafes, and counter-service retail shops need fast, touch-friendly point-of-sale software that keeps front-of-house billing and stock records aligned without legacy clutter.",
    challenge:
      "Slow counter checkout steps, disconnected menu/catalog updates, and manual end-of-day sales reconciliation.",
    solution:
      "A landscape tablet point-of-sale interface pairing visual menu/product tiles with an always-visible live order ticket, tax breakdown, and instant checkout controls.",
    designDirection: {
      theme: "Warm Paper & Terracotta Counter Register",
      typography: "Clean Sans-Serif Catalog + Tabular Figures",
      layoutPhilosophy:
        "Two-pane tablet split with large tap targets on the left and a structured live order summary on the right.",
      colors: ["#FBF8F3", "#F8F4EC", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Visual product and menu grid with category filtering",
      "Live order cart with quantity controls and table selection",
      "Tax, discount, and split-payment calculation panel",
      "Inventory-aware item availability and shift summaries",
    ],
    deliverables: [
      "Touch Tablet POS Interface",
      "Order & Table Ticket System",
      "Catalog & Inventory Foundation",
      "Receipt & Shift Reconciliation Views",
    ],
    implementationNotes: [
      "Product is currently in active development — hardware integrations and rollout schedule pending confirmation.",
      "Interface optimized for landscape tablets and counter touchscreens.",
    ],
  },
  {
    slug: "crewtaskflow",
    title: "CrewTaskFlow",
    category: "Team & Task Management",
    filterCategory: "Business Applications",
    secondaryFilters: ["SaaS Platforms"],
    archiveSection: "main",
    statusLabel: "In development",
    tagline:
      "A team task management platform to plan, track, and collaborate effectively.",
    description:
      "A team task management platform to plan, track, and collaborate effectively.",
    projectType: "Product in Development",
    attribution: "Vuqentra Product Studio • In development",
    isConcept: false,
    featured: true,
    cardSpan: "medium",
    deviceType: "window",
    technologies: ["Task Boards", "Team Assignment", "Status Tracking", "Workspaces"],
    accentColor: "#C85A32",
    badge: "Team SaaS",
    mockupKey: "crewtaskflow-board",
    clientContext:
      "Operational teams and growing businesses often outgrow sticky notes and chat threads while finding heavyweight enterprise project tools overly complex for daily coordination.",
    challenge:
      "Unclear task ownership, scattered status updates across messaging apps, and poor visibility into what is blocked or finished.",
    solution:
      "A clean, structured project workspace featuring clear board columns, visible assignees, and calm progress indicators across active team work.",
    designDirection: {
      theme: "Muted Sage & Warm Paper Workspace",
      typography: "Inter UI Sans + Clear Status Labels",
      layoutPhilosophy:
        "Uncluttered column cadence with restrained status badges and legible task cards.",
      colors: ["#FBF8F3", "#DCE2DB", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Visual Kanban task boards with clear stage columns",
      "Direct team member assignment and workload visibility",
      "Priority tagging and completion progress indicators",
      "Organized workspace view for recurring team workflows",
    ],
    deliverables: [
      "Task Board & Workflow Engine",
      "Team & Role Assignment Views",
      "Progress Tracking Indicators",
      "Responsive Web Workspace",
    ],
    implementationNotes: [
      "Product is currently in active development — collaboration modules and availability pending confirmation.",
      "Designed for everyday team adoption without steep onboarding curves.",
    ],
  },
  {
    slug: "squadora",
    title: "Squadora",
    category: "Business Operations",
    filterCategory: "SaaS Platforms",
    secondaryFilters: ["Business Applications"],
    archiveSection: "main",
    statusLabel: "In development",
    tagline:
      "A business operations platform to manage projects, teams, and resources.",
    description:
      "A business operations platform to manage projects, teams, and resources.",
    projectType: "Product in Development",
    attribution: "Vuqentra Product Studio • In development",
    isConcept: false,
    featured: true,
    cardSpan: "large",
    deviceType: "desktop",
    technologies: [
      "Operations Analytics",
      "Resource Planning",
      "Team Activity",
      "Schedule Views",
    ],
    accentColor: "#C85A32",
    badge: "Operations SaaS",
    mockupKey: "squadora-analytics",
    clientContext:
      "Service teams, clubs, and multi-project organizations need a shared operational view connecting project timelines, team capacity, and resource scheduling in one place.",
    challenge:
      "Disconnected tools for scheduling, team coordination, and operational reporting making resource planning reactive.",
    solution:
      "An operational analytics and coordination platform uniting project progress, team activity streams, and resource allocation charts in one unified view.",
    designDirection: {
      theme: "Deep Espresso & Warm Sand Operations Console",
      typography: "DM Serif Headings + Inter Tabular Metrics",
      layoutPhilosophy:
        "Wide analytical grid pairing clear resource charts with structured team activity feeds.",
      colors: ["#1A1715", "#F5EFE6", "#FBF8F3", "#C85A32"],
    },
    keyFeatures: [
      "Resource allocation and utilization chart views",
      "Live team activity stream and milestone checkpoints",
      "Unified project, schedule, and team workspace",
      "Role-appropriate operational summaries",
    ],
    deliverables: [
      "Operations Analytics Dashboard",
      "Team & Resource Scheduling Views",
      "Activity & Milestone Feed",
      "Multi-Workspace Architecture",
    ],
    implementationNotes: [
      "Product is currently in active development — specific release milestones pending confirmation.",
      "Visuals reflect active product interface concepts without live customer metrics.",
    ],
  },

  /* ========================================================================
     SELECTED PROJECT EXPERIENCE (Section 8)
     ======================================================================== */
  {
    slug: "restaurant-pos-system",
    title: "Restaurant POS System",
    category: "POS & Retail",
    filterCategory: "POS & Retail",
    secondaryFilters: ["Business Applications"],
    archiveSection: "experience",
    statusLabel: "Team Experience",
    tagline: "Billing, inventory, and operational workflows for restaurant businesses.",
    description:
      "Billing, inventory, and operational workflows for restaurant businesses.",
    projectType: "Team Experience",
    attribution: "Relevant Team Experience • POS & Hospitality Workflows",
    isConcept: false,
    featured: false,
    cardSpan: "medium",
    deviceType: "tablet",
    technologies: ["Order Billing", "Menu Categories", "Inventory Tracking", "Table Flow"],
    accentColor: "#C85A32",
    badge: "Team Experience",
    mockupKey: "restaurant-pos-counter",
    clientContext:
      "Hospitality and food-service counters require dependable billing speed during peak service hours alongside clear stock tracking across ingredients and packaged items.",
    challenge:
      "Peak-hour order bottlenecks, split-bill errors, and lack of real-time visibility into fast-moving inventory items.",
    solution:
      "Streamlined restaurant POS workflows connecting category-based order entry, table assignment, tax calculation, and stock deduction.",
    designDirection: {
      theme: "Warm Paper & High-Contrast Counter UI",
      typography: "Readable Sans-Serif + Clear Pricing Columns",
      layoutPhilosophy:
        "Minimal taps from item selection to settled bill, engineered for busy service counters.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Category-filtered food and beverage order entry",
      "Dine-in table selection and takeaway order modes",
      "GST / tax breakdown and draft/hold ticket support",
      "Inventory-linked item status and shift closeout",
    ],
    deliverables: [
      "Order & Billing Workflows",
      "Inventory & Menu Structure",
      "Shift Summary Reporting",
    ],
    implementationNotes: [
      "Represents relevant team experience in restaurant POS and billing systems; client identities withheld for confidentiality.",
    ],
  },
  {
    slug: "business-directory-platform",
    title: "Business Directory Platform",
    category: "Websites",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts", "Business Applications"],
    archiveSection: "experience",
    statusLabel: "Illustrative Concept",
    tagline: "A local business discovery platform with search and category-based browsing.",
    description:
      "A local business discovery platform with search and category-based browsing.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept • Directory Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Location Search", "Category Filters", "Listing Profiles", "Next.js"],
    accentColor: "#C85A32",
    badge: "Illustrative Concept",
    mockupKey: "business-directory",
    clientContext:
      "Local commerce ecosystems and regional directories need fast, uncluttered search interfaces where visitors can locate verified businesses by neighborhood and service category.",
    challenge:
      "Cluttered directory portals overloaded with ads that make finding trustworthy local providers frustrating on both desktop and mobile.",
    solution:
      "An editorial discovery platform combining instant keyword/city search, clear category chips, and clean business profile cards.",
    designDirection: {
      theme: "Warm Ivory & Espresso Editorial Directory",
      typography: "Serif Headings + Clean Filter Typography",
      layoutPhilosophy:
        "Search-first header followed by structured, scannable local listing cards.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Combined keyword, location, and category filtering",
      "Verified business listing cards with service tags",
      "Structured business detail view with direct contact actions",
      "Mobile-friendly filter drawer and fast page transitions",
    ],
    deliverables: [
      "Search & Filter UI Architecture",
      "Listing Card & Detail Templates",
      "Category Taxonomy Structure",
    ],
    implementationNotes: [
      "Illustrative design and architecture concept created by Vuqentra to demonstrate directory platform capabilities.",
    ],
  },
  {
    slug: "wedding-venue-website",
    title: "Wedding Venue Website",
    category: "Websites",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts"],
    archiveSection: "experience",
    statusLabel: "Illustrative Concept",
    tagline: "A venue discovery and booking experience for weddings and events.",
    description:
      "A venue discovery and booking experience for weddings and events.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept • Hospitality & Events Web",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Venue Showcase", "Date Inquiry", "Capacity Specs", "Responsive Web"],
    accentColor: "#C85A32",
    badge: "Illustrative Concept",
    mockupKey: "wedding-venue",
    clientContext:
      "Event venues, heritage estates, and wedding spaces need an inviting digital presence that communicates atmosphere, guest capacity, and seasonal availability without friction.",
    challenge:
      "Generic event sites that hide essential details like guest capacity, indoor/outdoor spaces, and clear tour inquiry steps.",
    solution:
      "An editorial hospitality showcase pairing warm architectural framing with clear venue space specifications and a streamlined private-tour request flow.",
    designDirection: {
      theme: "Warm Ivory, Sand & Terracotta Editorial",
      typography: "Playfair Display Serif + Refined Inter Body",
      layoutPhilosophy:
        "Generous whitespace, clear space-by-space capacity highlights, and an unobtrusive date-check bar.",
      colors: ["#FBF8F3", "#EFE8DC", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Editorial venue overview with indoor and courtyard spaces",
      "Clear guest capacity and seasonal package specs",
      "Direct date-availability and private walkthrough request bar",
      "Responsive mobile gallery and inquiry experience",
    ],
    deliverables: [
      "Editorial Venue Website Design",
      "Space & Capacity Showcase",
      "Date Inquiry & Walkthrough Flow",
    ],
    implementationNotes: [
      "Illustrative design concept by Vuqentra; venue branding and sample schedule data are fictional.",
    ],
  },

  /* ========================================================================
     ADDITIONAL WEBSITE & CONCEPT ARCHIVE ITEMS (Accessible via Filters & Slugs)
     ======================================================================== */
  {
    slug: "restaurant-hospitality-website",
    title: "Aura Trattoria & Dining",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Direct guest reservations & atmospheric culinary storytelling",
    description:
      "A culinary website concept engineered with interactive tasting menus, live table availability, and commission-free online booking.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Frontend Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "dual",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    accentColor: "#C85A32",
    badge: "Hospitality Web",
    mockupKey: "restaurant-website",
    clientContext:
      "Dining establishments benefit from direct table reservations to bypass third-party aggregator fees while presenting a calm digital experience.",
    challenge:
      "High booking aggregator commissions, fragmented reservation phone calls during service hours, and cluttered mobile menus.",
    solution:
      "An editorial dining flagship featuring seasonal tasting menus and direct calendar table booking.",
    designDirection: {
      theme: "Warm Ivory & Terracotta Hospitality",
      typography: "Playfair Display Serif + Inter Sans",
      layoutPhilosophy:
        "Generous whitespace and unobtrusive table reservation interactions.",
      colors: ["#FBF8F3", "#C85A32", "#1A1715", "#F5EFE6"],
    },
    keyFeatures: [
      "Table slot selection with reservation confirmation",
      "Interactive seasonal food & pairing menu",
      "Private dining inquiry builder",
      "Responsive mobile menu experience",
    ],
    deliverables: [
      "Custom Next.js Frontend",
      "Table Reservation Engine",
      "Interactive Menu Structure",
    ],
    implementationNotes: [
      "Illustrative hospitality website concept created by Vuqentra.",
    ],
  },
  {
    slug: "artisan-ecommerce-store",
    title: "Maison Terracotta",
    category: "E-commerce",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts", "POS & Retail"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Editorial online storefront with smooth cart and checkout flow",
    description:
      "An artisanal homeware storefront concept featuring clean variant discovery, fast cart drawer previews, and streamlined checkout.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Commerce Blueprint",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["WooCommerce", "Next.js", "Stripe", "Tailwind CSS"],
    accentColor: "#B34A24",
    badge: "Digital Commerce",
    mockupKey: "ecommerce-store",
    clientContext:
      "Independent brands and design studios need online storefronts that highlight craftsmanship while keeping checkout fast and straightforward.",
    challenge:
      "Slow catalog browsing on mobile and multi-step checkout friction causing abandoned carts.",
    solution:
      "An editorial storefront pairing clean collection storytelling with an instant slide-over cart and streamlined checkout.",
    designDirection: {
      theme: "Minimalist Editorial Sandstone",
      typography: "Serif Headlines + Clean Sans Pricing",
      layoutPhilosophy:
        "Asymmetrical catalog grids and uncluttered cart drawer previews.",
      colors: ["#FBF8F3", "#B34A24", "#D5A98C", "#1A1715"],
    },
    keyFeatures: [
      "Instant variant switching for sizes and finishes",
      "Streamlined single-page checkout flow",
      "Inventory-aware stock availability",
      "Curated editorial collection pages",
    ],
    deliverables: [
      "Editorial Storefront UI",
      "Cart & Checkout Flow",
      "Product Catalog Structure",
    ],
    implementationNotes: [
      "Illustrative e-commerce concept; product names and sample pricing are fictional.",
    ],
  },
  {
    slug: "real-estate-property-platform",
    title: "Aura Living Residences",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Architectural property discovery & private viewing requests",
    description:
      "A residential property showcase featuring interactive unit filters, floorplan details, and private viewing appointment booking.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Architecture Blueprint",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    accentColor: "#C85A32",
    badge: "Property Web",
    mockupKey: "property-website",
    clientContext:
      "Residential developments require clear, structured unit discovery and direct inquiry capture for prospective buyers.",
    challenge:
      "Static PDF brochures that fail to communicate floorplan availability clearly on mobile devices.",
    solution:
      "An interactive property listing platform with bedroom/status filters and direct viewing requests.",
    designDirection: {
      theme: "Warm Sand & Espresso Architecture",
      typography: "DM Serif Display + Inter Sans",
      layoutPhilosophy:
        "Structured spatial grids and clear unit specification cards.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Interactive unit filter by layout and availability",
      "Structured floorplan and specification overview",
      "Direct private viewing request flow",
    ],
    deliverables: [
      "Property Showcase Frontend",
      "Unit Filter Interface",
      "Viewing Request Form",
    ],
    implementationNotes: [
      "Illustrative property website concept created by Vuqentra.",
    ],
  },
  {
    slug: "saas-management-platform",
    title: "Strata SaaS Operations",
    category: "SaaS Platform",
    filterCategory: "Concepts",
    secondaryFilters: ["SaaS Platforms"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Multi-tenant workspace console & role-based administration",
    description:
      "A SaaS operations workspace concept with role-based permissions, billing rules, and structured audit feeds.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & SaaS Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "RBAC"],
    accentColor: "#C85A32",
    badge: "SaaS Architecture",
    mockupKey: "saas-platform",
    clientContext:
      "B2B SaaS products require clean multi-tenant organization switching, permissions, and transparent billing administration.",
    challenge:
      "Complex admin consoles that overwhelm team operators during routine workspace configuration.",
    solution:
      "A calm operations console organizing tenant settings, roles, and audit activity cleanly.",
    designDirection: {
      theme: "Warm Paper & Espresso Console",
      typography: "Inter UI Sans + Tabular Figures",
      layoutPhilosophy:
        "Predictable master-detail navigation and scannable status tables.",
      colors: ["#FBF8F3", "#FFFFFF", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Tenant workspace switching and isolation",
      "Role-based access control matrix",
      "Audit log and billing rule views",
    ],
    deliverables: [
      "Multi-Tenant Console UI",
      "RBAC Settings Architecture",
      "Audit Feed Design",
    ],
    implementationNotes: [
      "Illustrative SaaS console concept created by Vuqentra.",
    ],
  },
  {
    slug: "corporate-business-website",
    title: "Vanguard Capital Advisory",
    category: "Website Design",
    filterCategory: "Websites",
    secondaryFilters: ["Concepts"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Editorial corporate web presence & confidential intake",
    description:
      "An advisory corporate website concept featuring practice overviews, insights publishing, and confidential client intake.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Corporate Web",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    accentColor: "#1A1715",
    badge: "Corporate Web",
    mockupKey: "corporate-website",
    clientContext:
      "Advisory firms need an authoritative, understated digital presence with clean content structure and confidential inquiry handling.",
    challenge:
      "Outdated corporate templates that feel generic and bury practice areas.",
    solution:
      "A restrained editorial website with clear practice indexing, article layouts, and structured client intake.",
    designDirection: {
      theme: "Warm Sand & Deep Espresso",
      typography: "Editorial Serif + Crisp Inter Body",
      layoutPhilosophy:
        "Generous margins and structured typographic hierarchy.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Structured practice area index",
      "Editorial insights article layouts",
      "Confidential inquiry form workflow",
    ],
    deliverables: [
      "Corporate Web Frontend",
      "Insights Publishing Layouts",
      "Client Intake Pipeline",
    ],
    implementationNotes: [
      "Illustrative corporate website concept created by Vuqentra.",
    ],
  },
  {
    slug: "creative-studio-portfolio",
    title: "Atelier Form & Space",
    category: "Website Design",
    filterCategory: "Concepts",
    secondaryFilters: ["Websites"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Editorial studio portfolio with calm visual pacing",
    description:
      "An architectural portfolio concept pairing asymmetrical image grids with understated typography and case-study views.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Creative Direction",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "Motion", "Tailwind CSS"],
    accentColor: "#C85A32",
    badge: "Portfolio Web",
    mockupKey: "portfolio-website",
    clientContext:
      "Design and architecture studios need digital portfolios that reflect physical craft without heavy visual clutter.",
    challenge:
      "Template portfolios that flatten distinctive creative work into repetitive grids.",
    solution:
      "An asymmetrical editorial showcase with thoughtful spacing and smooth transitions.",
    designDirection: {
      theme: "Warm Ivory & Terracotta Minimal",
      typography: "Playfair Display Serif + Clean Sans",
      layoutPhilosophy: "Asymmetrical visual pacing with calm motion.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Asymmetrical project gallery grid",
      "Structured case-study detail layouts",
      "Project brief drawer integration",
    ],
    deliverables: [
      "Portfolio Web Design",
      "Case-Study Layout System",
      "Motion Direction",
    ],
    implementationNotes: [
      "Illustrative portfolio concept created by Vuqentra.",
    ],
  },
  {
    slug: "booking-appointment-platform",
    title: "Solace Wellness Appointments",
    category: "Business Application",
    filterCategory: "Concepts",
    secondaryFilters: ["Business Applications"],
    archiveSection: "concept",
    statusLabel: "Illustrative Concept",
    tagline: "Practitioner scheduling & self-service client intake",
    description:
      "A scheduling platform concept with multi-practitioner calendar slots, pre-visit intake forms, and automated reminders.",
    projectType: "Illustrative Concept",
    attribution: "Vuqentra Illustrative Concept & Booking Architecture",
    isConcept: true,
    featured: false,
    cardSpan: "medium",
    deviceType: "desktop",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    accentColor: "#C85A32",
    badge: "Booking Platform",
    mockupKey: "booking-platform",
    clientContext:
      "Clinics and wellness studios lose hours weekly to manual appointment coordination and phone tag.",
    challenge:
      "Double-booking across practitioner calendars and high no-show rates without automated confirmations.",
    solution:
      "A calm self-service booking experience showing live practitioner availability alongside structured digital intake.",
    designDirection: {
      theme: "Warm Ivory & Muted Clay",
      typography: "Warm Serif + Accessible Inter Sans",
      layoutPhilosophy:
        "Clear progressive booking flow from practitioner selection to confirmation.",
      colors: ["#FBF8F3", "#F5EFE6", "#1A1715", "#C85A32"],
    },
    keyFeatures: [
      "Real-time slot availability across practitioners",
      "Pre-visit digital intake questionnaire",
      "Automated confirmation and reminder flow",
    ],
    deliverables: [
      "Self-Service Booking Portal",
      "Practitioner Slot Grid",
      "Digital Intake Flow",
    ],
    implementationNotes: [
      "Illustrative booking platform concept created by Vuqentra.",
    ],
  },
];

export const PORTFOLIO_FILTERS: { id: WorkFilterKey; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "SaaS Platforms", label: "SaaS Platforms" },
  { id: "Business Applications", label: "Business Applications" },
  { id: "POS & Retail", label: "POS & Retail" },
  { id: "Websites", label: "Websites" },
  { id: "Concepts", label: "Concepts" },
];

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
      "Modern Next.js websites, WordPress & WooCommerce stores, and digital flagships engineered for speed and clarity.",
    link: "/services#web",
  },
  {
    num: "03",
    title: "Software Engineering",
    description:
      "Custom business operating platforms, multi-tenant SaaS architectures, POS billing terminals, and clean PostgreSQL schemas.",
    link: "/services#software",
  },
  {
    num: "04",
    title: "Integrations & Automation",
    description:
      "Payment gateways, accounting webhooks, WhatsApp notifications, and event-driven automation connecting your systems.",
    link: "/services#integrations",
  },
];
