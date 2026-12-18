import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/sections/section-shell";
import { PricingPackageCard } from "@/components/pricing/pricing-package-card";
import { getHomePricingPreviewPackages } from "@/data/pricing";

export function PricingPreview() {
  const packages = getHomePricingPreviewPackages();

  return (
    <SectionShell
      id="pricing"
      eyebrow="Pricing"
      reveal
      title="Starting packages"
      description="Sample tiers from our pricing config—INR with approximate USD. Custom scopes quoted on WhatsApp. No guaranteed rankings or revenue outcomes."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {packages.map((pkg) => (
          <PricingPackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
      {packages[0]?.price.inr != null && packages[0].price.usd != null ? (
        <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          Editable in{" "}
          <code className="text-white">src/data/pricing/packages.ts</code>
        </p>
      ) : null}
      <Link
        href="/pricing"
        className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-white hover:underline"
      >
        Full pricing overview
        <ArrowUpRight className="size-4" />
      </Link>
    </SectionShell>
  );
}