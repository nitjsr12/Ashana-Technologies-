/** Six services featured on the homepage preview grid. */
export const homeServiceSlugs = [
  "website-development",
  "seo-digital-marketing",
  "mobile-app-development",
  "ai-automation",
  "ecommerce-development",
  "custom-software",
] as const;

export type HomeServiceSlug = (typeof homeServiceSlugs)[number];