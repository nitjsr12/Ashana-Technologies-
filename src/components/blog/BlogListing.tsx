import { BlogSearch } from "@/components/blog/BlogSearch";
import type { BlogPostMeta } from "@/lib/blog";
import { BLOG_POSTS_PER_PAGE } from "@/lib/blog";

type BlogListingProps = {
  posts: BlogPostMeta[];
  categories: string[];
  tags: string[];
  searchParams: {
    page?: string;
    q?: string;
    category?: string;
    tag?: string;
  };
};

export function BlogListing({
  posts,
  categories,
  tags,
  searchParams,
}: BlogListingProps) {
  const page = Math.max(1, Number.parseInt(searchParams.page ?? "1", 10) || 1);

  return (
    <BlogSearch
      posts={posts}
      categories={categories}
      tags={tags}
      initialQuery={searchParams.q}
      initialCategory={searchParams.category}
      initialTag={searchParams.tag}
      page={page}
      pageSize={BLOG_POSTS_PER_PAGE}
    />
  );
}