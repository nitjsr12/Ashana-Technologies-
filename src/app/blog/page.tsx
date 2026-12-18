import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogListing } from "@/components/blog/BlogListing";
import { siteConfig } from "@/config/site";
import {
  getAllCategories,
  getAllPosts,
  getAllTags,
  getFeaturedPosts,
} from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles on web development, SEO, and performance from ${siteConfig.name}. Local MDX content—no external CMS.`,
  alternates: {
    canonical: "/blog",
  },
};

type BlogPageProps = {
  searchParams: Promise<{
    page?: string;
    q?: string;
    category?: string;
    tag?: string;
  }>;
};

export default function BlogPage({ searchParams }: BlogPageProps) {
  const posts = getAllPosts();
  const featured = getFeaturedPosts(1)[0];
  const categories = getAllCategories();
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Insights
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
        Ashana blog
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
        Educational articles published by {siteConfig.name}. Add new posts by
        creating MDX files in <code className="text-white">content/blog/</code>.
      </p>
      {featured ? (
        <section className="mt-12">
          <h2 className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
            Featured
          </h2>
          <div className="mt-4">
            <BlogCard post={featured} featured />
          </div>
        </section>
      ) : null}
      <section className="mt-14">
        <h2 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
          All articles
        </h2>
        <BlogListingSuspense
          searchParams={searchParams}
          posts={posts}
          featuredSlug={featured?.slug}
          categories={categories}
          tags={tags}
        />
      </section>
    </div>
  );
}

function BlogListingSuspense({
  searchParams,
  posts,
  featuredSlug,
  categories,
  tags,
}: {
  searchParams: BlogPageProps["searchParams"];
  posts: ReturnType<typeof getAllPosts>;
  featuredSlug?: string;
  categories: string[];
  tags: string[];
}) {
  return (
    <Suspense
      fallback={
        <p className="mt-6 text-sm text-muted-foreground">Loading articles…</p>
      }
    >
      <BlogListingSection
        searchParams={searchParams}
        posts={posts}
        featuredSlug={featuredSlug}
        categories={categories}
        tags={tags}
      />
    </Suspense>
  );
}

async function BlogListingSection({
  searchParams,
  posts,
  featuredSlug,
  categories,
  tags,
}: {
  searchParams: BlogPageProps["searchParams"];
  posts: ReturnType<typeof getAllPosts>;
  featuredSlug?: string;
  categories: string[];
  tags: string[];
}) {
  const params = await searchParams;
  const showFeatured =
    featuredSlug &&
    !params.q &&
    !params.category &&
    !params.tag &&
    !params.page;
  const listPosts = showFeatured
    ? posts.filter((p) => p.slug !== featuredSlug)
    : posts;

  return (
    <div className="mt-6">
      <BlogListing
        posts={listPosts}
        categories={categories}
        tags={tags}
        searchParams={params}
      />
    </div>
  );
}