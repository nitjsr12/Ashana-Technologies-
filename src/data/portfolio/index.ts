import { portfolioCategories } from "./categories";
import { portfolioProjects } from "./projects";
import type { PortfolioCategoryId, PortfolioProject } from "./types";

export type {
  PortfolioCategory,
  PortfolioCategoryId,
  PortfolioProject,
} from "./types";
export { portfolioCategories, portfolioProjects };

export function getPortfolioCategoryLabel(id: PortfolioCategoryId): string {
  return portfolioCategories.find((c) => c.id === id)?.label ?? id;
}

export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}

export function getAllPortfolioSlugs(): string[] {
  return portfolioProjects.map((p) => p.slug);
}

export function getFeaturedPortfolioProjects(): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.featured);
}

/** @deprecated Use getFeaturedPortfolioProjects — kept for gradual migration. */
export function getLegacyFeaturedCards() {
  return getFeaturedPortfolioProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    category: getPortfolioCategoryLabel(p.categoryId),
    summary: p.excerpt,
    tags: p.technologies.slice(0, 3),
  }));
}