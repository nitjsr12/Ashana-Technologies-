import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent } from "@/components/blog/BlogContent";
import { BlogShare } from "@/components/blog/BlogShare";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BlogEnquiryCta } from "@/components/blog/blog-enquiry-cta";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { getSiteUrl, siteConfig } from "@/config/site";
import { getBlogPostingJsonLd } from "@/lib/blog-json-ld";
import {
  extractTableOfContents,
  formatPostDate,
  getAllCategories,
  getAllPostSlugs,
  getAllTags,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import { compileBlogPost } from "@/lib/mdx";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  const canonical = `/blog/${post.slug}`;
  const imageUrl = post.featuredImage
    ? new URL(post.featuredImage, getSiteUrl()).toString()
    : undefined;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical },
    openGraph: {
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      title: post.title,
      description: post.description,
      url: canonical,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const content = await compileBlogPost(post.content);
  const toc = extractTableOfContents(post.content);
  const related = getRelatedPosts(slug);
  const articleUrl = new URL(`/blog/${post.slug}`, getSiteUrl()).toString();
  const jsonLd = getBlogPostingJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <header className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
            <Link
              href="/blog"
              className="text-sm text-muted-foreground hover:text-white"
            >
              ← Blog
            </Link>
            <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-cyan uppercase">
              {post.category}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              {post.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>{post.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="rounded border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground hover:text-white"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BlogShare url={articleUrl} title={post.title} />
            </div>
          </div>
          {post.featuredImage ? (
            <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
              <div className="relative aspect-[21/9] overflow-hidden rounded-xl border border-border">
                <Image
                  src={post.featuredImage}
                  alt=""
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1280px) 100vw, 1152px"
                />
              </div>
            </div>
          ) : null}
        </header>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16 lg:py-20">
          <BlogContent>{content}</BlogContent>
          <BlogSidebar
            toc={toc}
            categories={getAllCategories()}
            tags={getAllTags()}
            activeCategory={post.category}
          />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
          <BlogEnquiryCta articleTitle={post.title} />
          <RelatedPosts posts={related} />
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Published by {siteConfig.name}. Content is for education—not a
            guarantee of results.
          </p>
        </div>
      </article>
    </>
  );
}