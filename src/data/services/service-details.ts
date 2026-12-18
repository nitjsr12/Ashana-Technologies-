import type { ServiceDetail, ServiceSlug } from "./types";

export const serviceDetailsBySlug: Record<ServiceSlug, ServiceDetail> = {
  "website-development": {
    slug: "website-development",
    title: "Website Development",
    summary:
      "Marketing sites, corporate sites, and web platforms built for speed, clarity, and search.",
    whatsappIntent: "website",
    layout: "bento",
    seo: {
      title: "Website Development",
      description:
        "Business, corporate, and landing pages plus Next.js, WordPress, e-commerce, and web apps—engineered for performance and SEO.",
      keywords: [
        "website development",
        "Next.js websites",
        "WordPress",
        "corporate website",
        "landing pages",
      ],
    },
    hero: {
      eyebrow: "Website development",
      headline: "Sites that load fast and",
      highlight: "convert with clarity.",
      description:
        "From single landing pages to multi-section corporate platforms, we design and build websites that explain your offer in seconds and stay maintainable after launch.",
      highlights: [
        "Business & corporate sites",
        "Next.js & WordPress",
        "Landing pages & web apps",
      ],
    },
    introduction: {
      title: "Web presence engineered for growth",
      paragraphs: [
        "Your website is often the first sales conversation. We structure messaging, navigation, and page speed so visitors understand what you do—and how to take the next step.",
        "Ashana builds with modern stacks (Next.js, React, TypeScript) and proven CMS setups (including WordPress) depending on who will update content after launch.",
      ],
    },
    problems: {
      title: "Problems we see on broken sites",
      items: [
        {
          title: "Slow, bloated pages",
          body: "Heavy themes and unoptimized assets hurt rankings and make mobile visitors leave before they read.",
        },
        {
          title: "Unclear story",
          body: "Homepages that list features without explaining outcomes confuse buyers and waste ad spend.",
        },
        {
          title: "Hard to update",
          body: "Teams avoid publishing because every change needs a developer—or breaks the layout.",
        },
        {
          title: "SEO bolted on late",
          body: "Metadata, headings, and internal links get patched after launch instead of planned upfront.",
        },
      ],
    },
    solutions: {
      title: "How we fix it",
      items: [
        {
          title: "Architecture first",
          body: "Sitemaps, page templates, and content models defined before pixels so the site scales.",
        },
        {
          title: "Performance budgets",
          body: "Images, fonts, and JavaScript tuned for Core Web Vitals and real devices.",
        },
        {
          title: "Editor-friendly CMS",
          body: "WordPress or structured sections in Next.js so marketing can ship pages safely.",
        },
        {
          title: "Search-ready markup",
          body: "Semantic HTML, Open Graph, and schema hooks integrated during build—not after.",
        },
      ],
    },
    features: [
      { title: "Business websites", body: "Service-led sites for local and B2B brands with clear CTAs." },
      { title: "Corporate websites", body: "Multi-department IA, careers, investor pages, and compliance-friendly layouts." },
      { title: "Landing pages", body: "Campaign-specific pages with focused copy and measurable conversion paths." },
      { title: "Next.js websites", body: "App Router sites with static generation, partial prefetch, and typed content." },
      { title: "WordPress websites", body: "Custom themes or block patterns when non-technical teams need daily control." },
      { title: "E-commerce storefronts", body: "Product catalogue and checkout flows integrated with your stack." },
      { title: "Web applications", body: "Authenticated or workflow-driven web apps when a marketing site is not enough." },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "Headless CMS",
      "Vercel",
    ],
    process: [
      { step: "Discover", detail: "Goals, audiences, competitor landscape, and success metrics." },
      { step: "Structure", detail: "Sitemap, wireframes, and template system for each page type." },
      { step: "Design", detail: "Visual system, responsive layouts, and motion guidelines." },
      { step: "Build", detail: "Component-driven development with accessibility and SEO checks." },
      { step: "Launch", detail: "DNS, redirects, analytics, and handover documentation." },
      { step: "Grow", detail: "Iteration on content, speed, and conversion based on real traffic." },
    ],
    benefits: [
      { title: "Faster time to credibility", body: "Launch a site that looks established without months of rework." },
      { title: "Maintainable codebase", body: "Your team—or ours—can extend pages without fragile page builders." },
      { title: "SEO-aligned structure", body: "Headings, URLs, and internal links planned for long-term visibility." },
      { title: "Responsive by default", body: "Layouts tested from small phones to large desktops." },
    ],
    relatedProjects: [
      {
        title: "B2B marketing website",
        category: "Website",
        summary: "Positioning-led architecture with enquiry flows tuned for qualified leads.",
        tags: ["Next.js", "SEO"],
      },
      {
        title: "Campaign landing system",
        category: "Landing pages",
        summary: "Repeatable landing templates for paid media and product launches.",
        tags: ["Copy", "CRO"],
      },
    ],
    faqs: [
      {
        question: "Next.js or WordPress—which do you recommend?",
        answer:
          "Next.js when you want maximum performance and a modern component workflow. WordPress when non-technical editors publish daily and you need a familiar admin. We help you choose based on who maintains content.",
      },
      {
        question: "Do you migrate existing websites?",
        answer:
          "Yes. We plan redirects, preserve URLs where possible, and rebuild templates so SEO equity transfers cleanly.",
      },
      {
        question: "Can you integrate WhatsApp enquiries?",
        answer:
          "Yes. Prefilled WhatsApp links are our standard CTA pattern—no server-side lead storage required on your marketing site.",
      },
      {
        question: "Who hosts the site?",
        answer:
          "We typically deploy Next.js to Vercel or similar edge hosting. WordPress can live on managed PHP hosting. We document access for your team.",
      },
    ],
  },

  "seo-digital-marketing": {
    slug: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    summary:
      "Search visibility and campaigns that help the right customers find the business.",
    whatsappIntent: "seo",
    layout: "editorial",
    seo: {
      title: "SEO & Digital Marketing",
      description:
        "Technical SEO, on-page optimization, local SEO, keyword research, content strategy, audits, and performance tuning.",
      keywords: [
        "technical SEO",
        "local SEO",
        "keyword research",
        "SEO audit",
        "content strategy",
      ],
    },
    hero: {
      eyebrow: "SEO & digital marketing",
      headline: "Be found for",
      highlight: "intent—not noise.",
      description:
        "We align technical foundations, page content, and local signals so search engines—and humans—understand why you deserve the click.",
      highlights: [
        "Technical & on-page SEO",
        "Local visibility",
        "Audits & content plans",
      ],
    },
    introduction: {
      title: "Search as a product surface",
      paragraphs: [
        "Ranking is not a trick; it is the outcome of fast pages, clear information architecture, and content that answers real queries.",
        "Ashana combines engineering-level technical SEO with editorial planning so marketing and development teams work from the same roadmap.",
      ],
    },
    problems: {
      title: "What holds rankings back",
      items: [
        {
          title: "Crawl and index issues",
          body: "Broken canonicals, duplicate routes, or slow responses stop Google from trusting your site.",
        },
        {
          title: "Thin or misaligned pages",
          body: "Pages target keywords your product does not actually serve, leading to bounce and weak conversions.",
        },
        {
          title: "Weak local signals",
          body: "Inconsistent NAP data and missing location pages leave local demand on the table.",
        },
        {
          title: "Content without strategy",
          body: "Blog posts ship randomly instead of supporting pillars that build authority.",
        },
      ],
    },
    solutions: {
      title: "Our SEO approach",
      items: [
        {
          title: "Technical SEO",
          body: "Crawl budget, sitemaps, robots, structured data, and Core Web Vitals remediation.",
        },
        {
          title: "On-page SEO",
          body: "Titles, metas, headings, internal links, and SERP-ready snippets per template.",
        },
        {
          title: "Local SEO",
          body: "Location pages, Google Business Profile alignment, and local schema where relevant.",
        },
        {
          title: "Research-led content",
          body: "Keyword research and content briefs tied to funnel stage—not vanity volume.",
        },
      ],
    },
    features: [
      { title: "Technical SEO", body: "Site health, indexing, redirects, and JavaScript rendering considerations." },
      { title: "On-page SEO", body: "Template-level rules so every new page ships optimized." },
      { title: "Local SEO", body: "Maps, cities served, and localized landing experiences." },
      { title: "Keyword research", body: "Topic clusters mapped to services and proof points." },
      { title: "Content strategy", body: "Editorial calendar aligned with product launches and seasonality." },
      { title: "SEO audits", body: "Prioritized backlog with engineering and content owners assigned." },
      { title: "Performance optimization", body: "Speed improvements that support rankings and ad quality scores." },
    ],
    technologies: [
      "Google Search Console",
      "Schema.org",
      "Lighthouse",
      "PageSpeed Insights",
      "Next.js Metadata API",
      "Analytics-ready events",
    ],
    process: [
      { step: "Baseline audit", detail: "Crawl, rankings snapshot, and competitor gap analysis." },
      { step: "Technical fixes", detail: "Engineering tickets for indexation, speed, and structure." },
      { step: "Keyword map", detail: "URLs assigned to intents with cannibalization checks." },
      { step: "Content plan", detail: "Briefs for new and refreshed pages." },
      { step: "Publish & monitor", detail: "Search Console monitoring and iteration cycles." },
      { step: "Report & refine", detail: "Transparent metrics—no fabricated traffic claims." },
    ],
    benefits: [
      { title: "Engineering-aware SEO", body: "Recommendations developers can implement, not vague scorecards." },
      { title: "Sustainable content", body: "Fewer posts, higher intent match." },
      { title: "Local + global", body: "Playbooks for India markets and international English queries." },
      { title: "Faster pages", body: "Performance work that supports ads and organic together." },
    ],
    relatedProjects: [
      {
        title: "B2B marketing website",
        category: "SEO foundation",
        summary: "Structured data and template SEO baked into a Next.js rebuild.",
        tags: ["Technical SEO", "Schema"],
      },
      {
        title: "Local service expansion",
        category: "Local SEO",
        summary: "City landing templates with consistent NAP and internal linking.",
        tags: ["Local", "Content"],
      },
    ],
    faqs: [
      {
        question: "How long until we see SEO results?",
        answer:
          "Technical fixes can show indexation improvements within weeks. Competitive queries take longer. We set expectations based on your niche—not guaranteed #1 claims.",
      },
      {
        question: "Do you write all content?",
        answer:
          "We deliver briefs and can write key pages. Your subject-matter experts often supply technical detail we shape for search and readability.",
      },
      {
        question: "Can SEO run during a site rebuild?",
        answer:
          "Yes. Parallel audits ensure the new site launches with redirects, preserved URLs, and stronger templates than the old property.",
      },
      {
        question: "Do you manage paid ads?",
        answer:
          "We focus on organic search and landing-page quality. Paid media can align with our landing templates and UTM conventions.",
      },
    ],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary:
      "iOS and Android products shaped around how customers actually use them.",
    whatsappIntent: "app",
    layout: "split",
    seo: {
      title: "Mobile App Development",
      description:
        "Android, iOS, React Native, and cross-platform apps with API integration—designed for real-world usage.",
      keywords: [
        "mobile app development",
        "React Native",
        "iOS",
        "Android",
        "cross-platform",
      ],
    },
    hero: {
      eyebrow: "Mobile apps",
      headline: "Products people",
      highlight: "open every day.",
      description:
        "We design and build mobile experiences with offline-aware flows, clear navigation, and backend-ready integration patterns.",
      highlights: ["Android & iOS", "React Native", "API integration"],
    },
    introduction: {
      title: "Mobile built around the job to be done",
      paragraphs: [
        "Apps fail when they copy desktop dashboards into a small screen. We start with tasks your users repeat—booking, tracking, approving, selling—and design flows that respect thumb reach and interrupted sessions.",
        "Whether native or cross-platform, we document APIs and edge cases so your backend team or ours can connect services without guesswork.",
      ],
    },
    problems: {
      title: "Why apps stall after launch",
      items: [
        {
          title: "Feature sprawl",
          body: "Too many tabs and settings screens bury the one action users downloaded for.",
        },
        {
          title: "Unstable integrations",
          body: "APIs change without versioning strategy, causing crashes in production.",
        },
        {
          title: "Platform neglect",
          body: "Android and iOS diverge visually and functionally, doubling maintenance.",
        },
        {
          title: "Store rejection risk",
          body: "Privacy labels, permissions, and login flows that do not meet store policies.",
        },
      ],
    },
    solutions: {
      title: "How we ship mobile right",
      items: [
        {
          title: "Task-first UX",
          body: "Primary journeys prototyped and tested before full build.",
        },
        {
          title: "Shared design system",
          body: "Components that feel native on each OS while staying on-brand.",
        },
        {
          title: "Integration contracts",
          body: "OpenAPI or typed client layers with error states designed in UI.",
        },
        {
          title: "Release discipline",
          body: "Build channels, staged rollouts, and crash-conscious logging hooks.",
        },
      ],
    },
    features: [
      { title: "Android apps", body: "Material-aligned interfaces with performance on mid-range devices." },
      { title: "iOS apps", body: "Human-interface-conscious layouts and App Store readiness." },
      { title: "React Native", body: "Shared codebase when speed-to-market beats fully native polish." },
      { title: "Cross-platform apps", body: "Consistent logic with platform-specific navigation patterns." },
      { title: "API integration", body: "Auth, pagination, caching, and optimistic UI where it helps." },
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "REST & GraphQL clients",
      "Push notifications",
      "Secure storage patterns",
    ],
    process: [
      { step: "Discover", detail: "Users, devices, connectivity, and store constraints." },
      { step: "Prototype", detail: "Clickable flows for critical paths." },
      { step: "Design", detail: "UI kit, empty states, and error handling." },
      { step: "Develop", detail: "Sprint builds with test devices on real networks." },
      { step: "Test", detail: "Beta tracks and store checklist review." },
      { step: "Launch", detail: "Store assets, support docs, and iteration backlog." },
    ],
    benefits: [
      { title: "Cross-platform option", body: "React Native when one team should ship both stores." },
      { title: "Integration clarity", body: "Documented APIs reduce backend surprises." },
      { title: "Store-ready deliverables", body: "Icons, screenshots, and policy-aware flows included in planning." },
      { title: "Offline-aware UX", body: "Graceful degradation when connectivity drops." },
    ],
    relatedProjects: [
      {
        title: "Field operations mobile app",
        category: "Mobile",
        summary: "Offline-tolerant workflows for teams working away from desks.",
        tags: ["Android", "iOS"],
      },
      {
        title: "Customer self-service app",
        category: "React Native",
        summary: "Account, orders, and support chat entry in one cross-platform build.",
        tags: ["RN", "API"],
      },
    ],
    faqs: [
      {
        question: "Native or React Native?",
        answer:
          "Native when you need deep OS features or maximum performance per platform. React Native when one roadmap must serve both stores quickly with shared business logic.",
      },
      {
        question: "Do you build the backend?",
        answer:
          "We scope backends per project. This marketing site stays frontend-only; app backends are quoted separately with your stack preferences.",
      },
      {
        question: "How do updates work after launch?",
        answer:
          "We can retain a maintenance sprint or hand over repositories with documentation. Store update cadence is planned with you.",
      },
      {
        question: "Can you integrate WhatsApp from the app?",
        answer:
          "Yes—deep links and business API flows can be designed where Meta policies and your use case allow.",
      },
    ],
  },

  "ai-automation": {
    slug: "ai-automation",
    title: "AI Automation",
    summary:
      "Practical automation that takes repetitive work out of daily operations.",
    whatsappIntent: "ai",
    layout: "panels",
    seo: {
      title: "AI Automation",
      description:
        "AI chatbots, WhatsApp workflows, lead automation, business process automation, and product integrations.",
      keywords: [
        "AI automation",
        "chatbots",
        "WhatsApp automation",
        "business process automation",
      ],
    },
    hero: {
      eyebrow: "AI automation",
      headline: "Automate the repetitive.",
      highlight: "Keep humans in control.",
      description:
        "We implement automations that route leads, answer common questions, and connect your tools—without black-box magic or unreviewable decisions on critical workflows.",
      highlights: [
        "Chatbots & assistants",
        "WhatsApp workflows",
        "Process automation",
      ],
    },
    introduction: {
      title: "Automation that respects your business rules",
      paragraphs: [
        "AI is useful when it shortens response times and removes copy-paste—not when it invents policies. We map triggers, approvals, and fallbacks so staff can override automation when context matters.",
        "Integrations focus on APIs and webhooks your team already uses: CRM exports, spreadsheets, messaging channels, and internal dashboards.",
      ],
    },
    problems: {
      title: "Operational drag we target",
      items: [
        {
          title: "Slow lead response",
          body: "Enquiries sit in inboxes while competitors reply in minutes on WhatsApp.",
        },
        {
          title: "Manual data entry",
          body: "Staff retype order details between chat, sheets, and billing tools.",
        },
        {
          title: "Unanswered FAQs",
          body: "Support burns hours on the same pricing and shipping questions.",
        },
        {
          title: "Fragile scripts",
          body: "One-off macros break when a vendor changes an API field.",
        },
      ],
    },
    solutions: {
      title: "What we implement",
      items: [
        {
          title: "AI chatbots",
          body: "Grounded assistants on your docs with escalation to humans on WhatsApp or email.",
        },
        {
          title: "WhatsApp workflows",
          body: "Structured replies, qualification questions, and handoff when a lead is hot.",
        },
        {
          title: "Lead automation",
          body: "Routing, tagging, and notifications—respecting privacy and opt-in rules.",
        },
        {
          title: "Process automation",
          body: "Scheduled jobs, approvals, and monitoring with clear logs.",
        },
      ],
    },
    features: [
      { title: "AI chatbots", body: "FAQ, triage, and guided flows with reviewed knowledge bases." },
      { title: "WhatsApp workflows", body: "Template messages and session flows aligned with Meta policies." },
      { title: "Lead automation", body: "Capture, score, and notify sales without duplicate CRM entry." },
      { title: "Business process automation", body: "Connect approvals, reminders, and reporting steps." },
      { title: "AI integrations", body: "Embed models into dashboards, forms, and support tools you already use." },
    ],
    technologies: [
      "Webhook pipelines",
      "LLM APIs",
      "WhatsApp Business API",
      "Zapier/Make-style bridges",
      "Node automation scripts",
    ],
    process: [
      { step: "Map flows", detail: "Current manual steps and failure points documented." },
      { step: "Design guardrails", detail: "Human approval, logging, and opt-out paths." },
      { step: "Prototype", detail: "Pilot on one channel or team before full rollout." },
      { step: "Integrate", detail: "APIs, auth, and rate limits handled explicitly." },
      { step: "Train staff", detail: "Playbooks for overrides and exception handling." },
      { step: "Measure", detail: "Response time and error rates—no vanity AI demos." },
    ],
    benefits: [
      { title: "Faster responses", body: "Customers get answers while your team focuses on complex cases." },
      { title: "Auditable flows", body: "Logs and clear rules instead of opaque model behavior on money paths." },
      { title: "WhatsApp-native", body: "Meet buyers where they already message in India and abroad." },
      { title: "Composable", body: "Start small, add automations as confidence grows." },
    ],
    relatedProjects: [
      {
        title: "Support triage assistant",
        category: "AI chatbot",
        summary: "Doc-grounded answers with WhatsApp escalation for unresolved threads.",
        tags: ["LLM", "WhatsApp"],
      },
      {
        title: "Lead qualification bot",
        category: "Automation",
        summary: "Structured questions that tag enquiries before human follow-up.",
        tags: ["Workflow", "CRM export"],
      },
    ],
    faqs: [
      {
        question: "Will AI replace our staff?",
        answer:
          "No. We automate repetitive steps and route exceptions to people. High-stakes decisions stay with your team.",
      },
      {
        question: "Is customer data sent to models?",
        answer:
          "Only what you approve, with vendors and retention policies chosen during scoping. Sensitive flows can stay on-premise or rule-based.",
      },
      {
        question: "Can automation run without this website backend?",
        answer:
          "Yes. Automations live in your tools and workers. This site remains a frontend showcase; production automation is scoped per engagement.",
      },
      {
        question: "Do you support WhatsApp Business API setup?",
        answer:
          "We guide verification, templates, and webhook endpoints as part of automation projects.",
      },
    ],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    summary:
      "Online stores structured for catalogue, checkout, and the next stage of growth.",
    whatsappIntent: "ecommerce",
    layout: "stacked",
    seo: {
      title: "E-commerce Development",
      description:
        "Custom storefronts, catalogue architecture, checkout UX, and growth-ready e-commerce engineering.",
      keywords: [
        "e-commerce development",
        "online store",
        "checkout",
        "shopify alternative",
        "custom storefront",
      ],
    },
    hero: {
      eyebrow: "E-commerce",
      headline: "Commerce experiences",
      highlight: "built to scale.",
      description:
        "We engineer storefronts where product discovery, trust signals, and checkout friction are treated as engineering problems—not afterthoughts.",
      highlights: [
        "Catalogue & checkout",
        "Mobile commerce",
        "Analytics-ready",
      ],
    },
    introduction: {
      title: "Selling online without template ceilings",
      paragraphs: [
        "Off-the-shelf themes buckle when you need custom pricing, B2B carts, or multi-vendor logic. We design catalogue models and checkout steps that match how you actually sell.",
        "Performance and SEO matter for product pages too—slow PLPs and missing structured data cost both ads and organic reach.",
      ],
    },
    problems: {
      title: "Store friction we remove",
      items: [
        {
          title: "Confusing catalogue",
          body: "Filters and categories that do not match how shoppers describe products.",
        },
        {
          title: "Cart abandonment",
          body: "Unexpected shipping steps, weak mobile forms, and missing payment options.",
        },
        {
          title: "Ops blind spots",
          body: "Inventory and orders disconnected from the storefront team.",
        },
        {
          title: "Poor product SEO",
          body: "Duplicate titles, thin descriptions, and missing product schema.",
        },
      ],
    },
    solutions: {
      title: "Our commerce approach",
      items: [
        {
          title: "Catalogue modeling",
          body: "Variants, attributes, and collections that export cleanly to feeds.",
        },
        {
          title: "Checkout UX",
          body: "Guest checkout, wallets, and address patterns tuned for your markets.",
        },
        {
          title: "Trust & policy",
          body: "Shipping, returns, and support paths visible before payment.",
        },
        {
          title: "Measurement",
          body: "Event hooks for analytics without slowing the critical path.",
        },
      ],
    },
    features: [
      { title: "Custom storefronts", body: "Branded experiences beyond default theme limits." },
      { title: "Product management UX", body: "Flows for merchandising teams to update seasonal collections." },
      { title: "Payments-ready UI", body: "Integration points for gateways you select during scoping." },
      { title: "Order & fulfilment views", body: "Admin-style screens for operations when quoted." },
      { title: "Marketplace patterns", body: "Vendor onboarding and split catalogue when required." },
    ],
    technologies: [
      "Next.js",
      "Headless commerce APIs",
      "Stripe / Razorpay-ready UI",
      "Product schema",
      "Edge caching",
    ],
    process: [
      { step: "Merchandise audit", detail: "SKUs, variants, and fulfilment rules captured." },
      { step: "UX flows", detail: "Browse, PDP, cart, and checkout prototyped on mobile first." },
      { step: "Build", detail: "Performance-tested PLPs and transactional routes." },
      { step: "Integrate", detail: "Payments, tax, and shipping providers wired with test modes." },
      { step: "Launch", detail: "Feed exports, Search Console, and monitoring." },
      { step: "Optimize", detail: "CRO and search iterations on high-traffic categories." },
    ],
    benefits: [
      { title: "Own your experience", body: "No lock-in to a single theme vendor for differentiated brands." },
      { title: "Mobile-first revenue", body: "Checkout tuned for thumb input and intermittent networks." },
      { title: "SEO for products", body: "Clean URLs, schema, and unique descriptions per SKU template." },
      { title: "WhatsApp handoff", body: "High-consideration purchases can still convert via chat." },
    ],
    relatedProjects: [
      {
        title: "Multi-vendor e-commerce",
        category: "E-commerce",
        summary: "Catalogue, cart, and merchant onboarding with operational clarity.",
        tags: ["Storefront", "Vendors"],
      },
      {
        title: "D2C launch store",
        category: "E-commerce",
        summary: "Single-brand storefront with campaign landing tie-ins.",
        tags: ["Checkout", "Analytics"],
      },
    ],
    faqs: [
      {
        question: "Do you work with Shopify or WooCommerce?",
        answer:
          "We can extend or migrate from popular platforms. Custom Next.js storefronts are our sweet spot when you need flexibility.",
      },
      {
        question: "Who processes payments?",
        answer:
          "You choose the gateway. We implement client and webhook flows per provider documentation during the project.",
      },
      {
        question: "Can B2B pricing be supported?",
        answer:
          "Yes—customer tiers, quote flows, and login-gated catalogue are scoping topics we document early.",
      },
      {
        question: "How do enquiries work on this demo site?",
        answer:
          "Ashana’s site uses WhatsApp CTAs only. Your store can use the same pattern or full checkout—quoted separately.",
      },
    ],
  },

  "custom-software": {
    slug: "custom-software",
    title: "Custom Software Development",
    summary:
      "Software built around a real workflow, rather than a generic product template.",
    whatsappIntent: "software",
    layout: "timeline",
    seo: {
      title: "Custom Software Development",
      description:
        "SaaS platforms, admin panels, dashboards, API integrations, and bespoke business systems.",
      keywords: [
        "custom software",
        "SaaS development",
        "admin panel",
        "business dashboard",
        "API integration",
      ],
    },
    hero: {
      eyebrow: "Custom software",
      headline: "Systems shaped to",
      highlight: "your workflow.",
      description:
        "When spreadsheets and off-the-shelf SaaS stop fitting, we design software around roles, permissions, and data you already trust.",
      highlights: [
        "SaaS & dashboards",
        "Admin panels",
        "API integrations",
      ],
    },
    introduction: {
      title: "Software that matches operations",
      paragraphs: [
        "Custom does not mean heavyweight. We phase delivery so teams get a usable admin panel or dashboard early, then expand modules as adoption proves value.",
        "Frontends are our core strength; backends are scoped openly with your infra preferences or partner teams.",
      ],
    },
    problems: {
      title: "Signs you have outgrown tools",
      items: [
        {
          title: "Spreadsheet chaos",
          body: "Critical processes live in conflicting files with no audit trail.",
        },
        {
          title: "SaaS mismatch",
          body: "You pay for features you do not use and lack the one workflow you need.",
        },
        {
          title: "Data silos",
          body: "Teams export CSVs between systems daily.",
        },
        {
          title: "Permission gaps",
          body: "Everyone is admin because roles were never modeled.",
        },
      ],
    },
    solutions: {
      title: "What we build",
      items: [
        {
          title: "SaaS platforms",
          body: "Multi-tenant UIs, onboarding, and billing-ready surfaces when scoped.",
        },
        {
          title: "Admin panels",
          body: "CRUD, approvals, and search across your operational data.",
        },
        {
          title: "Business dashboards",
          body: "KPIs and drill-downs connected to live APIs—not static screenshots.",
        },
        {
          title: "API integrations",
          body: "Connect ERP, payment, logistics, and messaging providers deliberately.",
        },
      ],
    },
    features: [
      { title: "SaaS platforms", body: "Subscription products with role-based access and modular features." },
      { title: "Admin panels", body: "Internal tools optimized for keyboard-heavy daily use." },
      { title: "Business dashboards", body: "Real-time views with export and filter patterns." },
      { title: "API integrations", body: "Typed clients, retries, and visible error states in UI." },
      { title: "Custom business systems", body: "Workflows unique to your industry modeled explicitly." },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "REST / GraphQL",
      "Role-based UI",
      "PostgreSQL-ready patterns",
    ],
    process: [
      { step: "Workflow mapping", detail: "Interviews and shadowing converted to user stories." },
      { step: "Data model", detail: "Entities, permissions, and integration boundaries." },
      { step: "MVP scope", detail: "Smallest useful release with adoption metrics." },
      { step: "Build & review", detail: "Weekly demos with stakeholders." },
      { step: "Hardening", detail: "Auth, logging, and backup assumptions documented." },
      { step: "Handover", detail: "Runbooks and optional retainer support." },
    ],
    benefits: [
      { title: "Fit over force", body: "Software adapts to process—not the reverse." },
      { title: "Phased investment", body: "Ship MVPs before committing to every module." },
      { title: "Transparent integration", body: "API contracts shared with your technical team." },
      { title: "Maintainable UI", body: "Component libraries your staff can extend." },
    ],
    relatedProjects: [
      {
        title: "Operations admin console",
        category: "Admin panel",
        summary: "Role-based CRUD with approval queues for distributed teams.",
        tags: ["Dashboard", "RBAC"],
      },
      {
        title: "Partner SaaS portal",
        category: "SaaS",
        summary: "Tenant onboarding and usage summaries for B2B clients.",
        tags: ["SaaS", "API"],
      },
    ],
    faqs: [
      {
        question: "Do you only build frontends?",
        answer:
          "We lead on UI and often partner on APIs. Backend scope is quoted transparently—this marketing site intentionally has no server database.",
      },
      {
        question: "Can you migrate our legacy admin?",
        answer:
          "Yes. We strangle legacy modules by replacing high-pain screens first while integrations stay live.",
      },
      {
        question: "How is IP handled?",
        answer:
          "Contracts define repository ownership and licenses. We discuss this during discovery.",
      },
      {
        question: "What about security?",
        answer:
          "Auth flows, least-privilege roles, and secrets handling are planning topics—not checkbox audits with fabricated certifications.",
      },
    ],
  },

  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary:
      "Interfaces that are clear, considered, and ready for engineering.",
    whatsappIntent: "uiux",
    layout: "studio",
    seo: {
      title: "UI/UX Design",
      description:
        "Research-informed interface design, design systems, and handoff-ready specs for web and mobile products.",
      keywords: [
        "UI UX design",
        "product design",
        "design system",
        "Figma",
        "user experience",
      ],
    },
    hero: {
      eyebrow: "UI / UX design",
      headline: "Interfaces that feel",
      highlight: "inevitable.",
      description:
        "We design flows and visual systems that reduce cognitive load, reinforce trust, and translate cleanly into production components.",
      highlights: [
        "Product & marketing UI",
        "Design systems",
        "Engineering handoff",
      ],
    },
    introduction: {
      title: "Design as a build artifact",
      paragraphs: [
        "Pretty mockups that ignore edge cases become expensive arguments in development. We deliver states, spacing rules, and component specs engineers can implement without guesswork.",
        "Futuristic does not mean cluttered. Ashana’s aesthetic—dark surfaces, neon accents, tight type—shows in our own site and in client work when it fits the brand.",
      ],
    },
    problems: {
      title: "UX issues we correct",
      items: [
        {
          title: "Inconsistent UI",
          body: "Every screen reinvents buttons, spacing, and typography.",
        },
        {
          title: "Broken flows",
          body: "Users dead-end without recovery paths or clear next steps.",
        },
        {
          title: "Inaccessible contrast",
          body: "Text fails WCAG targets, especially on marketing gradients.",
        },
        {
          title: "Design-dev drift",
          body: "Figma files diverge from shipped CSS within one sprint.",
        },
      ],
    },
    solutions: {
      title: "Our design practice",
      items: [
        {
          title: "Research snapshots",
          body: "Lightweight interviews or analytics reviews when data exists—no fabricated personas.",
        },
        {
          title: "Flow design",
          body: "Happy paths plus errors, empty states, and loading skeletons.",
        },
        {
          title: "Visual systems",
          body: "Tokens, grids, and components aligned with your engineering stack.",
        },
        {
          title: "Handoff kits",
          body: "Annotated specs and component maps for Next.js or mobile teams.",
        },
      ],
    },
    features: [
      { title: "Marketing site UI", body: "Hero through footer systems that developers can componentize." },
      { title: "Product UX", body: "Dashboards, settings, and onboarding for SaaS and apps." },
      { title: "Design systems", body: "Reusable primitives with variant rules and documentation." },
      { title: "Motion guidelines", body: "Purposeful animation specs—not decoration-only transitions." },
      { title: "Accessibility reviews", body: "Contrast, focus order, and touch target checks." },
    ],
    technologies: [
      "Figma",
      "Design tokens",
      "Tailwind mapping",
      "shadcn/ui patterns",
      "Prototyping",
    ],
    process: [
      { step: "Listen", detail: "Goals, constraints, and existing brand assets." },
      { step: "Structure", detail: "Flows and low-fidelity wireframes for agreement." },
      { step: "Visual", detail: "High-fidelity UI with responsive breakpoints." },
      { step: "Prototype", detail: "Interactive paths for stakeholders and testing." },
      { step: "Handoff", detail: "Specs, exports, and pairing with engineering." },
      { step: "Validate", detail: "Post-launch tweaks from real usage when available." },
    ],
    benefits: [
      { title: "Engineering-ready", body: "Designs map to real components, not impossible effects." },
      { title: "Cohesive brand", body: "One visual language across web and product." },
      { title: "Accessible defaults", body: "Contrast and focus treated as requirements." },
      { title: "Faster builds", body: "Less rework when design and dev share a system." },
    ],
    relatedProjects: [
      {
        title: "B2B marketing website",
        category: "Web UI",
        summary: "Marketing system with repeatable sections and CTA patterns.",
        tags: ["UI", "Responsive"],
      },
      {
        title: "Field operations mobile app",
        category: "Mobile UX",
        summary: "Task flows optimized for one-handed use in the field.",
        tags: ["UX", "Mobile"],
      },
    ],
    faqs: [
      {
        question: "Do you design without development?",
        answer:
          "Yes. Design-only engagements include handoff packages. Many clients pair design with our engineering practice.",
      },
      {
        question: "Will you use our brand guidelines?",
        answer:
          "We extend existing guides or help define one when you are starting fresh.",
      },
      {
        question: "How many revision rounds?",
        answer:
          "Scoped per project with milestone approvals. We avoid unlimited vague revisions by structuring feedback at wireframe and visual stages.",
      },
      {
        question: "Can you redesign an existing product?",
        answer:
          "Yes—in phased releases so users are not hit with a total visual reset overnight unless planned.",
      },
    ],
  },
};