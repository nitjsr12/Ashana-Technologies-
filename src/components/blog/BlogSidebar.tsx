import Link from "next/link";
import type { TocItem } from "@/lib/blog/types";
import { cn } from "@/lib/utils";

type BlogSidebarProps = {
  toc: TocItem[];
  categories: string[];
  tags: string[];
  activeCategory?: string;
};

export function BlogSidebar({
  toc,
  categories,
  tags,
  activeCategory,
}: BlogSidebarProps) {
  return (
    <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
      {toc.length > 0 ? (
        <nav aria-labelledby="toc-heading">
          <h2
            id="toc-heading"
            className="font-mono text-[10px] tracking-[0.2em] text-cyan uppercase"
          >
            On this page
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? "pl-3" : undefined}>
                <a
                  href={`#${item.id}`}
                  className="text-muted-foreground transition-colors hover:text-white"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      {categories.length > 0 ? (
        <div>
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Categories
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition-colors",
                    activeCategory === category
                      ? "border-neon/40 bg-neon/10 text-neon"
                      : "border-border text-muted-foreground hover:text-white",
                  )}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {tags.length > 0 ? (
        <div>
          <h2 className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Tags
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {tags.slice(0, 12).map((tag) => (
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
        </div>
      ) : null}
    </aside>
  );
}