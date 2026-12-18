import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/blog/format";
import type { BlogPostMeta } from "@/lib/blog/types";

type BlogCardProps = {
  post: BlogPostMeta;
  featured?: boolean;
};

export function BlogCard({ post, featured }: BlogCardProps) {
  return (
    <article
      className={
        featured
          ? "group grid overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-2"
          : "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
      }
    >
      {post.featuredImage ? (
        <div className={featured ? "relative aspect-[16/10] lg:aspect-auto lg:min-h-full" : "relative aspect-[16/10]"}>
          <Image
            src={post.featuredImage}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      ) : null}
      <BlogCardBody post={post} featured={featured} />
    </article>
  );
}

function BlogCardBody({
  post,
  featured,
}: {
  post: BlogPostMeta;
  featured?: boolean;
}) {
  return (
    <div className={featured ? "flex flex-col justify-center p-8" : "flex flex-1 flex-col p-5"}>
      <p className="font-mono text-[10px] tracking-[0.18em] text-cyan uppercase">
        {post.category}
      </p>
      <h3 className={featured ? "mt-3 text-2xl font-medium text-white" : "mt-2 text-lg font-medium text-white"}>
        <Link href={`/blog/${post.slug}`} className="hover:text-neon">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
        {post.description}
      </p>
      <p className="mt-4 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
        {formatPostDate(post.date)} · {post.readingMinutes} min read
      </p>
    </div>
  );
}