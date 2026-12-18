import { BlogCard } from "@/components/blog/BlogCard";
import type { BlogPostMeta } from "@/lib/blog/types";

type BlogGridProps = {
  posts: BlogPostMeta[];
};

export function BlogGrid({ posts }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No articles match your filters.</p>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug}>
          <BlogCard post={post} />
        </li>
      ))}
    </ul>
  );
}