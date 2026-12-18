"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import { getPortfolioCategoryLabel } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type PortfolioCardProps = {
  project: PortfolioProject;
  index: number;
};

export function PortfolioCard({ project, index }: PortfolioCardProps) {
  const category = getPortfolioCategoryLabel(project.categoryId);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group relative"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="block overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.coverImage}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={index < 3}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
          <div
            className={cn(
              "absolute top-4 left-4 rounded border px-2 py-1 font-mono text-[10px] tracking-[0.16em] uppercase",
              project.workType === "concept"
                ? "border-cyan/40 bg-background/80 text-cyan"
                : "border-neon/40 bg-background/80 text-neon",
            )}
          >
            {project.workType} work
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-end p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <p className="line-clamp-3 text-sm leading-6 text-white/90">
              {project.excerpt}
            </p>
          </div>
        </div>
        <div className="flex items-start justify-between gap-3 p-5">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
              {category}
            </p>
            <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-white">
              {project.title}
            </h3>
          </div>
          <ArrowUpRight
            aria-hidden
            className="size-5 shrink-0 text-neon transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </Link>
    </motion.article>
  );
}