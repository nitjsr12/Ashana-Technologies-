import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { getAllPortfolioSlugs } from "@/data/portfolio";
import { getAllToolSlugs } from "@/data/free-tools";
import { getAllPostSlugs } from "@/lib/blog";

const staticRoutes = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/pricing",
  "/free-tools",
  "/blog",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  const core = staticRoutes.map((path) => ({
    url: new URL(path, base).toString(),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const portfolio = getAllPortfolioSlugs().map((slug) => ({
    url: new URL(`/portfolio/${slug}`, base).toString(),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const tools = getAllToolSlugs().map((slug) => ({
    url: new URL(`/free-tools/${slug}`, base).toString(),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));
  const blog = getAllPostSlugs().map((slug) => ({
    url: new URL(`/blog/${slug}`, base).toString(),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));
  return [...core, ...portfolio, ...tools, ...blog];
}
