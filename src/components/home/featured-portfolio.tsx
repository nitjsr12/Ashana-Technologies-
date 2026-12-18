"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/sections/section-shell";
import {
  getFeaturedPortfolioProjects,
  getPortfolioCategoryLabel,
} from "@/data/portfolio";

type FeaturedItem = ReturnType<typeof getFeaturedPortfolioProjects>[number];

export function FeaturedPortfolio() {
  const featured = getFeaturedPortfolioProjects();

  return (
    <>
      <SectionShell
        id="portfolio"
        eyebrow="Portfolio"
        title="Featured work"
        description="Concept and demo projects only—clearly labeled. Client case studies with named results are added when we have permission."
        reveal
        className="lg:hidden"
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {featured.map((item) => (
            <li key={item.slug} data-stagger-card>
              <PortfolioCard item={item} />
            </li>
          ))}
        </ul>
        <PortfolioCta />
      </SectionShell>

      <section
        data-reveal
        data-horizontal-panel
        className="relative hidden border-t border-border lg:block"
        aria-labelledby="portfolio-showcase-title"
      >
        <div className="mx-auto max-w-6xl px-8 py-24">
          <header data-reveal-header className="max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
              Portfolio
            </p>
            <h2
              id="portfolio-showcase-title"
              data-animate-heading
              className="mt-4 text-4xl leading-tight font-medium tracking-[-0.03em] text-white"
            >
              Featured work
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Scroll sideways through selected builds—demo and concept work with
              honest labeling.
            </p>
          </header>
        </div>
        <div className="overflow-hidden px-8 pb-24">
          <ul data-horizontal-track className="flex w-max gap-6 pr-8">
            {featured.map((item) => (
              <li
                key={item.slug}
                data-stagger-card
                className="w-[min(72vw,22rem)] shrink-0"
              >
                <PortfolioCard item={item} parallax />
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-6xl px-8 pb-24">
          <PortfolioCta />
        </div>
      </section>
    </>
  );
}

function PortfolioCta() {
  return (
    <div className="mt-10">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm text-neon underline-offset-4 hover:underline"
      >
        View portfolio
        <ArrowUpRight className="size-4" />
      </Link>
    </div>
  );
}

function PortfolioCard({
  item,
  parallax,
}: {
  item: FeaturedItem;
  parallax?: boolean;
}) {
  return (
    <Link
      href={`/portfolio/${item.slug}`}
      className="neon-card group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-secondary/40"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        data-parallax={parallax ? "0.08" : undefined}
      >
        <Image
          src={item.coverImage}
          alt=""
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 1024px) 100vw, 22rem"
        />
      </div>
      <FeaturedCardBody item={item} />
    </Link>
  );
}

function FeaturedCardBody({ item }: { item: FeaturedItem }) {
  return (
    <div className="flex flex-1 flex-col p-6">
      <p className="font-mono text-[10px] tracking-[0.2em] text-cyan uppercase">
        {getPortfolioCategoryLabel(item.categoryId)} · {item.workType}
      </p>
      <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-white">
        {item.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
        {item.excerpt}
      </p>
    </div>
  );
}