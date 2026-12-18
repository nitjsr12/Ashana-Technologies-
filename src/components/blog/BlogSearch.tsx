"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import type { BlogPostMeta } from "@/lib/blog/types";
import { cn } from "@/lib/utils";

type BlogSearchProps = {
  posts: BlogPostMeta[];
  categories: string[];
  tags: string[];
  initialCategory?: string;
  initialTag?: string;
  initialQuery?: string;
  page: number;
  pageSize: number;
};

export function BlogSearch({
  posts,
  categories,
  tags,
  initialCategory,
  initialTag,
  initialQuery = "",
  page,
  pageSize,
}: BlogSearchProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory ?? "");
  const [tag, setTag] = useState(initialTag ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category && post.category !== category) return false;
      if (tag && !post.tags.includes(tag)) return false;
      if (!q) return true;
      const haystack = [post.title, post.description, post.category, ...post.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, query, category, tag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            aria-label="Search blog articles"
            className="w-full rounded-md border border-border bg-card py-2 pr-3 pl-10 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-neon"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Category"
            value={category}
            onChange={setCategory}
            options={categories}
          />
          <FilterSelect
            label="Tag"
            value={tag}
            onChange={setTag}
            options={tags}
          />
          <button
            type="button"
            className="rounded-md border border-border px-3 py-2 text-xs text-muted-foreground hover:text-white"
            onClick={() => {
              setQuery("");
              setCategory("");
              setTag("");
            }}
          >
            Clear filters
          </button>
        </div>
      </div>
      <BlogGrid posts={paginated} />
      {totalPages > 1 ? (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          query={query}
          category={category}
          tag={tag}
        />
      ) : null}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex items-center gap-2 text-xs text-muted-foreground">
      {label}
      <select
        className="rounded-md border border-border bg-card px-2 py-2 text-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function Pagination({
  currentPage,
  totalPages,
  query,
  category,
  tag,
}: {
  currentPage: number;
  totalPages: number;
  query: string;
  category: string;
  tag: string;
}) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);

  function hrefFor(page: number) {
    const p = new URLSearchParams(params);
    if (page > 1) p.set("page", String(page));
    else p.delete("page");
    const s = p.toString();
    return s ? `/blog?${s}` : "/blog";
  }

  return (
    <nav aria-label="Blog pagination" className="flex items-center justify-center gap-2">
      {currentPage > 1 ? (
        <a href={hrefFor(currentPage - 1)} className={pageLinkClass()}>
          Previous
        </a>
      ) : null}
      <span className="font-mono text-xs text-muted-foreground">
        Page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages ? (
        <a href={hrefFor(currentPage + 1)} className={pageLinkClass()}>
          Next
        </a>
      ) : null}
    </nav>
  );
}

function pageLinkClass() {
  return cn(
    "rounded-md border border-border px-3 py-2 text-sm text-white hover:border-neon/40",
  );
}