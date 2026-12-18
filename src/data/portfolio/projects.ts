import type { PortfolioProject } from "./types";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "b2b-marketing-site",
    title: "B2B marketing website",
    categoryId: "websites",
    excerpt:
      "Positioning-led site architecture with fast pages and enquiry flows tuned for qualified leads.",
    description:
      "A concept B2B marketing site exploring how service firms can explain outcomes, proof, and pricing paths without clutter.",
    workType: "concept",
    coverImage: "/portfolio/covers/b2b-marketing-site.svg",
    gallery: [
      "/portfolio/gallery/b2b-marketing-site-1.svg",
      "/portfolio/gallery/b2b-marketing-site-2.svg",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
    challenge:
      "Prospects bounce when the homepage lists services but never states who the firm helps or what happens after enquiry.",
    solution:
      "A narrative homepage, sector-specific proof sections, and WhatsApp-first CTAs with scoped landing pages for campaigns.",
    results:
      "Concept outcome: clearer story arc and faster perceived load on mobile. Not tied to a live client or measured campaign.",
    featured: true,
  },
  {
    slug: "corporate-brand-platform",
    title: "Corporate brand platform",
    categoryId: "websites",
    excerpt:
      "Multi-section corporate site with careers, news, and investor-ready content templates.",
    description:
      "Demo corporate platform for a fictional conglomerate—shows IA for divisions, governance pages, and consistent brand language.",
    workType: "demo",
    coverImage: "/portfolio/covers/corporate-brand-platform.svg",
    gallery: [
      "/portfolio/gallery/corporate-brand-platform-1.svg",
      "/portfolio/gallery/corporate-brand-platform-2.svg",
    ],
    technologies: ["Next.js", "CMS-ready sections", "Accessibility", "i18n-ready layout"],
    challenge:
      "Corporate sites grow messy when every department publishes pages without shared templates.",
    solution:
      "Template library for division pages, news, and policy documents with enforced typography and CTA patterns.",
    results:
      "Demo outcome: editorial team can add pages within guardrails. No live deployment or traffic data claimed.",
  },
  {
    slug: "operations-web-app",
    title: "Operations web application",
    categoryId: "web-applications",
    excerpt:
      "Role-based dashboard for scheduling, approvals, and operational search.",
    description:
      "Concept operations console demonstrating dense data UI that stays legible on dark surfaces.",
    workType: "concept",
    coverImage: "/portfolio/covers/operations-web-app.svg",
    gallery: [
      "/portfolio/gallery/operations-web-app-1.svg",
      "/portfolio/gallery/operations-web-app-2.svg",
    ],
    technologies: ["React", "TypeScript", "Data tables", "API-ready UI"],
    challenge:
      "Teams switch between spreadsheets and legacy tools because the official app is slow and opaque.",
    solution:
      "Task-centric navigation, filterable tables, and explicit approval states with audit-friendly layouts.",
    results:
      "Concept outcome: fewer clicks for common approvals in usability walkthroughs—not production metrics.",
  },
  {
    slug: "ai-triage-console",
    title: "AI support triage console",
    categoryId: "web-applications",
    excerpt:
      "Human-in-the-loop interface for reviewing AI-drafted replies before send.",
    description:
      "Demo console for support leads to approve, edit, or escalate automated responses.",
    workType: "demo",
    coverImage: "/portfolio/covers/ai-triage-console.svg",
    gallery: [
      "/portfolio/gallery/ai-triage-console-1.svg",
      "/portfolio/gallery/ai-triage-console-2.svg",
    ],
    technologies: ["Next.js", "LLM integration UI", "Webhooks", "Role-based access"],
    challenge:
      "Fully automated replies risk policy mistakes; fully manual support does not scale.",
    solution:
      "Queue UI with confidence cues, quick edits, and escalation to WhatsApp or email workflows.",
    results:
      "Demo outcome: structured review path in prototypes only. No client SLA or cost savings figures stated.",
  },
  {
    slug: "field-operations-app",
    title: "Field operations mobile app",
    categoryId: "mobile-apps",
    excerpt:
      "Offline-tolerant workflows for technicians capturing jobs on site.",
    description:
      "Concept mobile app for field teams—job lists, photo capture placeholders, and sync-ready forms.",
    workType: "concept",
    coverImage: "/portfolio/covers/field-operations-app.svg",
    gallery: [
      "/portfolio/gallery/field-operations-app-1.svg",
      "/portfolio/gallery/field-operations-app-2.svg",
    ],
    technologies: ["React Native", "Offline patterns", "Secure storage", "Maps-ready UI"],
    challenge:
      "Connectivity drops on site; paper notes sync poorly with back-office systems.",
    solution:
      "Offline drafts, clear sync status, and thumb-friendly primary actions per job type.",
    results:
      "Concept outcome: task completion in poor connectivity scenarios in testing—not a deployed fleet rollout.",
    featured: true,
  },
  {
    slug: "consumer-wellness-app",
    title: "Consumer wellness companion",
    categoryId: "mobile-apps",
    excerpt:
      "Habit tracking and education flows with calm, accessible UI.",
    description:
      "Demo consumer app exploring onboarding, streak views, and content cards without health claims.",
    workType: "demo",
    coverImage: "/portfolio/covers/consumer-wellness-app.svg",
    gallery: [
      "/portfolio/gallery/consumer-wellness-app-1.svg",
      "/portfolio/gallery/consumer-wellness-app-2.svg",
    ],
    technologies: ["iOS UI patterns", "Android UI patterns", "Motion", "Notifications-ready"],
    challenge:
      "Wellness apps overwhelm users with charts before habits stick.",
    solution:
      "Single primary daily action, gentle reminders, and progressive disclosure for history.",
    results:
      "Demo outcome: improved clarity in moderated user interviews for the prototype—no App Store performance data.",
  },
  {
    slug: "technical-seo-refactor",
    title: "Technical SEO refactor",
    categoryId: "seo",
    excerpt:
      "Crawl, indexation, and template SEO for a large marketing property.",
    description:
      "Concept SEO engagement documenting audits and fixes for a fictional multi-locale site.",
    workType: "concept",
    coverImage: "/portfolio/covers/technical-seo-refactor.svg",
    gallery: [
      "/portfolio/gallery/technical-seo-refactor-1.svg",
      "/portfolio/gallery/technical-seo-refactor-2.svg",
    ],
    technologies: ["Search Console", "Schema.org", "Core Web Vitals", "Next.js metadata"],
    challenge:
      "Duplicate routes and slow templates prevented reliable indexing after a replatform.",
    solution:
      "Canonical map, redirect plan, template-level metadata rules, and performance budget tickets.",
    results:
      "Concept outcome: prioritized fix backlog and improved lab performance scores in staging—no ranking guarantees or traffic lifts claimed.",
  },
  {
    slug: "multi-vendor-commerce",
    title: "Multi-vendor e-commerce",
    categoryId: "e-commerce",
    excerpt:
      "Marketplace storefront with vendor onboarding and split catalogue views.",
    description:
      "Demo marketplace UI for browsing, vendor pages, and cart flows without live payment processing.",
    workType: "demo",
    coverImage: "/portfolio/covers/multi-vendor-commerce.svg",
    gallery: [
      "/portfolio/gallery/multi-vendor-commerce-1.svg",
      "/portfolio/gallery/multi-vendor-commerce-2.svg",
    ],
    technologies: ["Next.js", "Product schema", "Checkout UI", "Analytics hooks"],
    challenge:
      "Marketplaces confuse buyers when vendor policies and shipping differ item to item.",
    solution:
      "Vendor badges, consolidated cart review, and policy summaries before checkout.",
    results:
      "Demo outcome: clearer checkout review in usability tests. No GMV or conversion statistics presented.",
    featured: true,
  },
  {
    slug: "product-design-system",
    title: "Product design system",
    categoryId: "ui-ux",
    excerpt:
      "Dark UI kit with tokens, components, and engineering handoff specs.",
    description:
      "Concept design system aligned with Ashana’s futuristic aesthetic for SaaS dashboards.",
    workType: "concept",
    coverImage: "/portfolio/covers/product-design-system.svg",
    gallery: [
      "/portfolio/gallery/product-design-system-1.svg",
      "/portfolio/gallery/product-design-system-2.svg",
    ],
    technologies: ["Figma", "Design tokens", "shadcn mapping", "Accessibility"],
    challenge:
      "Product teams ship inconsistent buttons and spacing across squads.",
    solution:
      "Tokenized color/type scales, component variants, and usage docs tied to Tailwind classes.",
    results:
      "Concept outcome: faster mock-to-dev alignment in sample screens—not a published open-source kit.",
  },
  {
    slug: "fintech-marketing-ui",
    title: "Fintech marketing UI",
    categoryId: "ui-ux",
    excerpt:
      "Trust-forward marketing pages for a regulated financial product.",
    description:
      "Demo marketing UI stressing compliance-friendly disclaimers and readable typography.",
    workType: "demo",
    coverImage: "/portfolio/covers/fintech-marketing-ui.svg",
    gallery: [
      "/portfolio/gallery/fintech-marketing-ui-1.svg",
      "/portfolio/gallery/fintech-marketing-ui-2.svg",
    ],
    technologies: ["Figma", "Responsive grids", "Motion specs", "Content design"],
    challenge:
      "Fintech landing pages often hide fees and risk language below the fold.",
    solution:
      "Above-fold clarity, structured comparison blocks, and accessible contrast throughout.",
    results:
      "Demo outcome: improved comprehension in copy tests. No guarantees of approval rates or signups.",
  },
];