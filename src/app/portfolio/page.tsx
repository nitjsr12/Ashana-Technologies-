import type { Metadata } from "next";
import { PortfolioExplorer } from "@/components/portfolio/portfolio-explorer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Portfolio from ${siteConfig.name}: concept and demo work across websites, apps, SEO, e-commerce, and UI/UX—labeled honestly without invented client results.`,
};

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Portfolio
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
        Selected work & concepts
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
        Every item is labeled as <strong className="font-medium text-white">concept</strong> or{" "}
        <strong className="font-medium text-white">demo</strong> work. We do not publish fictional
        client names, revenue lifts, or ranking guarantees.
      </p>
      <div className="mt-12">
        <PortfolioExplorer />
      </div>
    </div>
  );
}