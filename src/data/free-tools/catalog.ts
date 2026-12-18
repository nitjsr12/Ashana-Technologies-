import type { FreeToolDefinition, ToolCategoryId } from "./types";

export const toolCategories: { id: ToolCategoryId; label: string }[] = [
  { id: "seo", label: "SEO" },
  { id: "developer", label: "Developer" },
  { id: "business", label: "Business" },
  { id: "marketing", label: "Marketing" },
];

export const freeToolsCatalog: FreeToolDefinition[] = [
  {
    slug: "meta-tag-generator",
    title: "Meta Tag Generator",
    shortDescription: "Generate title, description, and Open Graph meta tags.",
    description:
      "Build SEO-friendly meta and social tags from your page details. Output is plain text you can paste into your site head—nothing is sent to a server.",
    categoryId: "seo",
    keywords: ["meta tags", "open graph", "seo title"],
    popular: true,
  },
  {
    slug: "seo-audit-checklist-generator",
    title: "SEO Audit Checklist Generator",
    shortDescription: "Custom on-page and technical checklist for your site type.",
    description:
      "Creates a downloadable-style checklist for manual reviews. Browser-only: cannot crawl private servers, backlinks, or Search Console data.",
    categoryId: "seo",
    keywords: ["seo audit", "checklist", "technical seo"],
    recentlyAdded: true,
  },
  {
    slug: "robots-txt-generator",
    title: "Robots.txt Generator",
    shortDescription: "Compose a robots.txt file with allow/disallow rules.",
    description:
      "Generate robots.txt content with sitemap directive support. Validate paths before deploying to your host.",
    categoryId: "seo",
    keywords: ["robots.txt", "crawl rules"],
  },
  {
    slug: "xml-sitemap-generator",
    title: "XML Sitemap Generator",
    shortDescription: "Build a simple XML sitemap from a URL list.",
    description:
      "Paste URLs to generate sitemap XML locally. For large sites, use your CMS or build pipeline—this tool suits smaller sets.",
    categoryId: "seo",
    keywords: ["xml sitemap", "sitemap generator"],
    popular: true,
  },
  {
    slug: "keyword-density-checker",
    title: "Keyword Density Checker",
    shortDescription: "Measure word frequency and focus keyword density.",
    description:
      "Analyze pasted copy in the browser. Helpful for spotting repetition—not a substitute for quality content or rankings.",
    categoryId: "seo",
    keywords: ["keyword density", "content analysis"],
  },
  {
    slug: "json-formatter-validator",
    title: "JSON Formatter & Validator",
    shortDescription: "Validate, pretty-print, and minify JSON.",
    description: "Parse JSON safely with clear errors. Format with indentation or compress to a single line.",
    categoryId: "developer",
    keywords: ["json formatter", "json validator"],
    popular: true,
  },
  {
    slug: "html-formatter",
    title: "HTML Formatter",
    shortDescription: "Beautify HTML markup for reading and diffing.",
    description:
      "Formats HTML as text only—your input is never executed or injected into the page DOM.",
    categoryId: "developer",
    keywords: ["html formatter", "beautify html"],
  },
  {
    slug: "css-minifier",
    title: "CSS Minifier",
    shortDescription: "Minify CSS with clean-css.",
    description:
      "Compress stylesheets while preserving valid syntax. Review output before production use.",
    categoryId: "developer",
    keywords: ["css minifier"],
  },
  {
    slug: "javascript-minifier",
    title: "JavaScript Minifier",
    shortDescription: "Minify JavaScript using Terser.",
    description: "Parser-based minification—safer than regex-only shrinkers. Check licenses for third-party code.",
    categoryId: "developer",
    keywords: ["javascript minifier", "terser"],
    recentlyAdded: true,
  },
  {
    slug: "base64-encoder-decoder",
    title: "Base64 Encoder & Decoder",
    shortDescription: "Encode or decode UTF-8 text to Base64.",
    description: "Handles Unicode via standard text encoding APIs in your browser.",
    categoryId: "developer",
    keywords: ["base64 encoder", "base64 decoder"],
  },
  {
    slug: "url-encoder-decoder",
    title: "URL Encoder & Decoder",
    shortDescription: "encodeURIComponent and decodeURIComponent helpers.",
    description: "Encode query values or decode percent-encoded strings with validation.",
    categoryId: "developer",
    keywords: ["url encode", "url decode"],
  },
  {
    slug: "gst-calculator",
    title: "GST Calculator",
    shortDescription: "GST inclusive/exclusive with CGST/SGST or IGST split.",
    description:
      "India GST math for common rates. Confirm rates and rules with your accountant—this is a helper, not tax advice.",
    categoryId: "business",
    keywords: ["gst calculator", "cgst sgst", "igst"],
    popular: true,
  },
  {
    slug: "profit-margin-calculator",
    title: "Profit Margin Calculator",
    shortDescription: "Gross margin from cost and selling price.",
    description: "Compute margin amount and percentage from cost and revenue inputs.",
    categoryId: "business",
    keywords: ["profit margin", "gross margin"],
  },
  {
    slug: "roi-calculator",
    title: "ROI Calculator",
    shortDescription: "Return on investment from gain and cost.",
    description: "Simple ROI percentage and net gain—no guaranteed returns implied.",
    categoryId: "business",
    keywords: ["roi calculator", "return on investment"],
  },
  {
    slug: "invoice-generator",
    title: "Invoice Generator",
    shortDescription: "Line items, tax, print layout, and PDF download.",
    description:
      "Build a printable invoice in the browser. Data stays on your device unless you export or print.",
    categoryId: "business",
    keywords: ["invoice generator", "pdf invoice"],
    popular: true,
    recentlyAdded: true,
  },
  {
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    shortDescription: "Find percentages, increase, and decrease.",
    description: "Common percentage formulas for quick business math.",
    categoryId: "business",
    keywords: ["percentage calculator"],
  },
  {
    slug: "instagram-caption-generator",
    title: "Instagram Caption Generator",
    shortDescription: "Template-based captions by tone and topic.",
    description:
      "Deterministic caption suggestions from local templates—not connected to an external AI API.",
    categoryId: "marketing",
    keywords: ["instagram caption"],
    recentlyAdded: true,
  },
  {
    slug: "instagram-hashtag-generator",
    title: "Instagram Hashtag Generator",
    shortDescription: "Hashtag sets from your keywords.",
    description: "Combines your keywords with curated tag patterns. Review relevance before posting.",
    categoryId: "marketing",
    keywords: ["instagram hashtags"],
  },
  {
    slug: "business-name-generator",
    title: "Business Name Generator",
    shortDescription: "Name ideas from industry and keyword seeds.",
    description:
      "Seeded word combinations for brainstorming. Check trademarks and domains before adopting a name.",
    categoryId: "marketing",
    keywords: ["business name generator"],
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Generator",
    shortDescription: "QR image download for URLs or text.",
    description: "Renders QR codes locally and lets you download PNG files.",
    categoryId: "marketing",
    keywords: ["qr code generator"],
    popular: true,
  },
];