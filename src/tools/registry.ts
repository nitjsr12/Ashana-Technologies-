import type { ComponentType } from "react";

export type ToolComponent = ComponentType;

/** Slugs with implemented tools—must match catalog entries. */
export const implementedToolSlugs = [
  "meta-tag-generator",
  "seo-audit-checklist-generator",
  "robots-txt-generator",
  "xml-sitemap-generator",
  "keyword-density-checker",
  "json-formatter-validator",
  "html-formatter",
  "css-minifier",
  "javascript-minifier",
  "base64-encoder-decoder",
  "url-encoder-decoder",
  "gst-calculator",
  "profit-margin-calculator",
  "roi-calculator",
  "percentage-calculator",
  "invoice-generator",
  "instagram-caption-generator",
  "instagram-hashtag-generator",
  "business-name-generator",
  "qr-code-generator",
] as const;

const toolLoaders: Record<string, () => Promise<ToolComponent>> = {
  "meta-tag-generator": async () =>
    (await import("@/tools/seo-tools")).MetaTagGeneratorTool,
  "seo-audit-checklist-generator": async () =>
    (await import("@/tools/seo-tools")).SeoAuditChecklistTool,
  "robots-txt-generator": async () =>
    (await import("@/tools/seo-tools")).RobotsTxtGeneratorTool,
  "xml-sitemap-generator": async () =>
    (await import("@/tools/seo-tools")).XmlSitemapGeneratorTool,
  "keyword-density-checker": async () =>
    (await import("@/tools/seo-tools")).KeywordDensityCheckerTool,
  "json-formatter-validator": async () =>
    (await import("@/tools/developer-tools")).JsonFormatterValidatorTool,
  "html-formatter": async () =>
    (await import("@/tools/developer-tools")).HtmlFormatterTool,
  "css-minifier": async () =>
    (await import("@/tools/developer-tools")).CssMinifierTool,
  "javascript-minifier": async () =>
    (await import("@/tools/developer-tools")).JavascriptMinifierTool,
  "base64-encoder-decoder": async () =>
    (await import("@/tools/developer-tools")).Base64EncoderDecoderTool,
  "url-encoder-decoder": async () =>
    (await import("@/tools/developer-tools")).UrlEncoderDecoderTool,
  "gst-calculator": async () =>
    (await import("@/tools/business-tools")).GstCalculatorTool,
  "profit-margin-calculator": async () =>
    (await import("@/tools/business-tools")).ProfitMarginCalculatorTool,
  "roi-calculator": async () =>
    (await import("@/tools/business-tools")).RoiCalculatorTool,
  "percentage-calculator": async () =>
    (await import("@/tools/business-tools")).PercentageCalculatorTool,
  "invoice-generator": async () =>
    (await import("@/tools/invoice-generator")).InvoiceGeneratorTool,
  "instagram-caption-generator": async () =>
    (await import("@/tools/marketing-tools")).InstagramCaptionGeneratorTool,
  "instagram-hashtag-generator": async () =>
    (await import("@/tools/marketing-tools")).InstagramHashtagGeneratorTool,
  "business-name-generator": async () =>
    (await import("@/tools/marketing-tools")).BusinessNameGeneratorTool,
  "qr-code-generator": async () =>
    (await import("@/tools/marketing-tools")).QrCodeGeneratorTool,
};

export function isRegisteredTool(slug: string): boolean {
  return slug in toolLoaders;
}

export function getToolLoader(slug: string): (() => Promise<ToolComponent>) | undefined {
  return toolLoaders[slug];
}