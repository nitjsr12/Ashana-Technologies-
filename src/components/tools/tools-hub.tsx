"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  freeToolsCatalog,
  getPopularTools,
  getRecentlyAddedTools,
  toolCategories,
  type ToolCategoryId,
} from "@/data/free-tools";
import { ToolCard } from "@/components/tools/tool-card";
import { toolFieldClass } from "@/components/tools/tool-shell";
import { cn } from "@/lib/utils";

export function ToolsHub() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ToolCategoryId | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return freeToolsCatalog.filter((tool) => {
      const matchesCategory =
        category === "all" || tool.categoryId === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        tool.title,
        tool.shortDescription,
        tool.description,
        ...tool.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  const popular = getPopularTools();
  const recent = getRecentlyAddedTools();

  return (
    <div className="space-y-14">
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools…"
          className={cn(toolFieldClass(), "pl-10")}
          aria-label="Search tools"
        />
      </div>
      <section>
        <div
          role="tablist"
          aria-label="Tool categories"
          className="flex flex-wrap gap-2"
        >
          <CategoryChip
            active={category === "all"}
            onClick={() => setCategory("all")}
          >
            All
          </CategoryChip>
          {toolCategories.map((cat) => (
            <CategoryChip
              key={cat.id}
              active={category === cat.id}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </CategoryChip>
          ))}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <li key={tool.slug}>
              <ToolCard tool={tool} />
            </li>
          ))}
        </ul>
        {filtered.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">
            No tools match your search. Try another keyword or category.
          </p>
        ) : null}
      </section>
      {query === "" && category === "all" ? (
        <>
          <ToolRow title="Popular tools" tools={popular} />
          <ToolRow title="Recently added" tools={recent} />
        </>
      ) : null}
    </div>
  );
}

function CategoryChip({
  children,
  active,
  onClick,
}: {
  children: import("react").ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors",
        active
          ? "border-neon/50 bg-neon/10 text-neon"
          : "border-border bg-card text-muted-foreground hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

function ToolRow({
  title,
  tools,
}: {
  title: string;
  tools: typeof freeToolsCatalog;
}) {
  if (tools.length === 0) return null;
  return (
    <section>
      <h2 className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        {title}
      </h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <li key={tool.slug}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>
    </section>
  );
}