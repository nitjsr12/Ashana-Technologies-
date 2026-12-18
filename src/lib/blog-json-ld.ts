import { getSiteUrl } from "@/config/site";
import type { BlogPostMeta } from "@/lib/blog";

export function getBlogPostingJsonLd(post: BlogPostMeta) {
  const url = new URL(`/blog/${post.slug}`, getSiteUrl()).toString();
  const image = post.featuredImage
    ? new URL(post.featuredImage, getSiteUrl()).toString()
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: post.author,
      url: getSiteUrl().toString(),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    ...(image ? { image } : {}),
    keywords: post.tags.join(", "),
    articleSection: post.category,
    isAccessibleForFree: true,
    inLanguage: "en-IN",
  };
}

/** Legacy export — same payload as Article schema. */
export function getArticleJsonLd(post: BlogPostMeta) {
  return getBlogPostingJsonLd(post);
}