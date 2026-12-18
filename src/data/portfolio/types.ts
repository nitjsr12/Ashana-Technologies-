export const portfolioCategoryIds = [
  "websites",
  "web-applications",
  "mobile-apps",
  "seo",
  "e-commerce",
  "ui-ux",
] as const;

export type PortfolioCategoryId = (typeof portfolioCategoryIds)[number];

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  label: string;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  categoryId: PortfolioCategoryId;
  description: string;
  excerpt: string;
  /** Concept/demo work is labeled explicitly—no fictional client names. */
  workType: "concept" | "demo";
  coverImage: string;
  gallery: string[];
  technologies: string[];
  challenge: string;
  solution: string;
  /** Qualitative outcomes only—no invented metrics. */
  results: string;
  liveUrl?: string;
  featured?: boolean;
};