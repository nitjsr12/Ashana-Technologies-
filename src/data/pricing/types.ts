export type PricingServiceId = "website" | "seo" | "mobile" | "ai";

export type PriceDisplay = {
  /** Starting from amount in INR; null when custom-only. */
  inr: number | null;
  /** Starting from amount in USD; null when custom-only. */
  usd: number | null;
  /** When true, show custom quotation instead of numeric prices. */
  isCustom: boolean;
};

export type PricingPackage = {
  id: string;
  serviceId: PricingServiceId;
  name: string;
  summary: string;
  price: PriceDisplay;
  features: string[];
  deliveryEstimate: string;
  support: string;
  highlighted?: boolean;
};

export type PricingServiceLine = {
  id: PricingServiceId;
  title: string;
  description: string;
  disclaimer: string;
};