import { freeToolsCatalog, toolCategories } from "./catalog";
import type { FreeToolDefinition, ToolCategoryId } from "./types";

export type { FreeToolDefinition, ToolCategoryId } from "./types";
export { freeToolsCatalog, toolCategories };

export function getToolBySlug(slug: string): FreeToolDefinition | undefined {
  return freeToolsCatalog.find((t) => t.slug === slug);
}

export function getAllToolSlugs(): string[] {
  return freeToolsCatalog.map((t) => t.slug);
}

export function getPopularTools(): FreeToolDefinition[] {
  return freeToolsCatalog.filter((t) => t.popular);
}

export function getRecentlyAddedTools(): FreeToolDefinition[] {
  return freeToolsCatalog.filter((t) => t.recentlyAdded);
}

export function getRelatedTools(
  slug: string,
  limit = 4,
): FreeToolDefinition[] {
  const current = getToolBySlug(slug);
  if (!current) return [];
  return freeToolsCatalog
    .filter((t) => t.slug !== slug && t.categoryId === current.categoryId)
    .slice(0, limit);
}

export function getCategoryLabel(id: ToolCategoryId): string {
  return toolCategories.find((c) => c.id === id)?.label ?? id;
}

/** Home page preview list */
export function getHomeToolsPreview() {
  return getPopularTools().slice(0, 4);
}