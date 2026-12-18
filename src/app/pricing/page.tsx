import type { Metadata } from "next";
import Link from "next/link";
import { PricingSections } from "@/components/pricing/pricing-sections";
import { pricingServiceLines } from "@/data/pricing";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Configurable packages for websites, SEO, mobile apps, and AI automation from ${siteConfig.name}. Starting prices in INR and USD; custom quotes on WhatsApp.`,
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Pricing
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
        Transparent starting points
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
        Packages are configured in local data files and shown in INR with approximate USD equivalents.
        Final quotes follow discovery on WhatsApp. We do not guarantee Google rankings or specific
        business results.
      </p>
      <nav
        aria-label="Pricing categories"
        className="mt-8 flex flex-wrap gap-2 border-b border-border pb-6"
      >
        {pricingServiceLines.map((line) => (
          <Link
            key={line.id}
            href={`#${line.id}`}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-neon/30 hover:text-white"
          >
            {line.title}
          </Link>
        ))}
      </nav>
      <div className="mt-12">
        <PricingSections />
      </div>
    </div>
  );
}