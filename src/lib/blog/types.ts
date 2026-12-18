export type BlogPostFrontmatter = {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  featuredImage: string;
  published: boolean;
  featured?: boolean;
};

export type BlogPostMeta = BlogPostFrontmatter & {
  readingMinutes: number;
  readingText: string;
};

export type BlogPost = BlogPostMeta & {
  content: string;
};

export type TocItem = {
  id: string;
  title: string;
  level: 2 | 3;
};