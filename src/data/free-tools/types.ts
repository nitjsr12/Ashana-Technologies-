export const toolCategoryIds = [
  "seo",
  "developer",
  "business",
  "marketing",
] as const;

export type ToolCategoryId = (typeof toolCategoryIds)[number];

export type FreeToolDefinition = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  categoryId: ToolCategoryId;
  keywords: string[];
  popular?: boolean;
  recentlyAdded?: boolean;
};