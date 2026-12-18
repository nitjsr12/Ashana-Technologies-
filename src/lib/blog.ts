import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type {
  BlogPost,
  BlogPostFrontmatter,
  BlogPostMeta,
  TocItem,
} from "@/lib/blog/types";

export type {
  BlogPost,
  BlogPostFrontmatter,
  BlogPostMeta,
  TocItem,
} from "@/lib/blog/types";
export { formatPostDate } from "@/lib/blog/format";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content/blog");

export const BLOG_POSTS_PER_PAGE = 6;

function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function extractTableOfContents(content: string): TocItem[] {
  const items: TocItem[] = [];
  for (const line of content.split("\n")) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    if (level !== 2 && level !== 3) continue;
    const title = match[2].replace(/#+$/, "").trim();
    items.push({ id: slugifyHeading(title), title, level });
  }
  return items;
}

function parseFrontmatter(
  data: Record<string, unknown>,
  fileSlug: string,
): BlogPostFrontmatter | null {
  const title = typeof data.title === "string" ? data.title : "";
  const description = typeof data.description === "string" ? data.description : "";
  const slug = typeof data.slug === "string" ? data.slug : fileSlug;
  const date = typeof data.date === "string" ? data.date : "";
  const author =
    typeof data.author === "string" ? data.author : "Ashana Technologies";
  const category = typeof data.category === "string" ? data.category : "General";
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : [];
  const featuredImage =
    typeof data.featuredImage === "string" ? data.featuredImage : "";
  const published = data.published !== false;
  const featured = data.featured === true;

  if (!title || !slug || !date) return null;

  return {
    title,
    description,
    slug,
    date,
    author,
    category,
    tags,
    featuredImage,
    published,
    featured,
  };
}

function listMdxFiles(): string[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) return [];
  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"));
}

function readPostFile(filename: string): BlogPost | null {
  const filePath = path.join(BLOG_CONTENT_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fileSlug = filename.replace(/\.mdx$/, "");
  const frontmatter = parseFrontmatter(data as Record<string, unknown>, fileSlug);
  if (!frontmatter) return null;

  const stats = readingTime(content);

  return {
    ...frontmatter,
    content,
    readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
    readingText: stats.text,
  };
}

function toMeta(post: BlogPost): BlogPostMeta {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- strip MDX body from listings
  const { content, ...meta } = post;
  return meta;
}

export function getAllPosts(includeUnpublished = false): BlogPostMeta[] {
  return listMdxFiles()
    .map((file) => readPostFile(file))
    .filter((post): post is BlogPost => Boolean(post))
    .filter((post) => includeUnpublished || post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(toMeta);
}

export function getPostBySlug(slug: string): BlogPost | null {
  for (const file of listMdxFiles()) {
    const post = readPostFile(file);
    if (post?.slug === slug && post.published) return post;
  }
  return null;
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getFeaturedPosts(limit = 3): BlogPostMeta[] {
  const posts = getAllPosts();
  const featured = posts.filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return [...featured, ...posts.filter((p) => !p.featured)].slice(0, limit);
}

export function getAllCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))].sort();
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) tags.add(tag);
  }
  return [...tags].sort();
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostMeta[] {
  const current = getPostBySlug(slug);
  if (!current) return [];
  const all = getAllPosts().filter((p) => p.slug !== slug);
  const scored = all.map((post) => {
    let score = 0;
    if (post.category === current.category) score += 3;
    for (const tag of post.tags) {
      if (current.tags.includes(tag)) score += 1;
    }
    return { post, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.date).getTime() - new Date(a.post.date).getTime(),
    )
    .slice(0, limit)
    .map((s) => s.post);
}