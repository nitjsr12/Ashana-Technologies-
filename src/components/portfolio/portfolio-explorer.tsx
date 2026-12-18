"use client";

import { useMemo, useState, type ReactNode } from "react";
import { portfolioCategories, portfolioProjects } from "@/data/portfolio";
import type { PortfolioCategoryId } from "@/data/portfolio";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { cn } from "@/lib/utils";

export function PortfolioExplorer() {
  const [active, setActive] = useState<PortfolioCategoryId | "all">("all");

  const filtered = useMemo(() => {
    if (active === "all") return portfolioProjects;
    return portfolioProjects.filter((p) => p.categoryId === active);
  }, [active]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        <FilterChip
          pressed={active === "all"}
          onClick={() => setActive("all")}
        >
          All
        </FilterChip>
        {portfolioCategories.map((cat) => (
          <FilterChip
            key={cat.id}
            pressed={active === cat.id}
            onClick={() => setActive(cat.id)}
          >
            {cat.label}
          </FilterChip>
        ))}
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <li key={project.slug}>
            <PortfolioCard project={project} index={index} />
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">
          No projects in this category yet.
        </p>
      ) : null}
    </div>
  );
}

function FilterChip({
  children,
  pressed,
  onClick,
}: {
  children: ReactNode;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={pressed}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors",
        pressed
          ? "border-neon/50 bg-neon/10 text-neon"
          : "border-border bg-card text-muted-foreground hover:border-border hover:text-white",
      )}
    >
      {children}
    </button>
  );
}