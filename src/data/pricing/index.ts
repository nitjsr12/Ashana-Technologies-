import { pricingPackages } from "./packages";
import type { PricingPackage, PricingServiceId, PricingServiceLine } from "./types";

export type { PriceDisplay, PricingPackage, PricingServiceId, PricingServiceLine } from "./types";
export { pricingPackages };

export const pricingServiceLines: PricingServiceLine[] = [
  {
    id: "website",
    title: "Website Development",
    description: "Marketing and corporate sites through to custom web applications.",
    disclaimer:
      "Prices are starting points in INR and USD. Final quotes depend on scope, content readiness, and integrations.",
  },
  {
    id: "seo",
    title: "SEO & Digital Marketing",
    description: "Audits, fixes, and ongoing search programs—without guaranteed rankings.",
    disclaimer:
      "SEO packages improve technical health and content clarity. We do not promise specific Google positions or traffic volumes.",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    description: "MVPs through cross-platform products with store-ready delivery.",
    disclaimer:
      "App store fees, backend hosting, and third-party APIs are billed separately when applicable.",
  },
  {
    id: "ai",
    title: "AI Automation",
    description: "Practical automations with human oversight and clear guardrails.",
    disclaimer:
      "Automations are scoped to your tools and policies. We do not guarantee business outcomes or cost savings figures.",
  },
];

export function getPackagesForService(
  serviceId: PricingServiceId,
): PricingPackage[] {
  return pricingPackages.filter((pkg) => pkg.serviceId === serviceId);
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Three highlighted packages for the home page pricing preview. */
export function getHomePricingPreviewPackages(): PricingPackage[] {
  const ids = ["website-business", "seo-growth", "mobile-business"];
  return ids
    .map((id) => pricingPackages.find((p) => p.id === id))
    .filter((p): p is PricingPackage => Boolean(p));
}

export function getPricingLineTitle(serviceId: PricingServiceId): string {
  return (
    pricingServiceLines.find((line) => line.id === serviceId)?.title ??
    serviceId
  );
}