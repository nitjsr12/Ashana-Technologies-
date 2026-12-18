import { services } from "./catalog";
import { serviceDetailsBySlug } from "./service-details";
import type { ServiceDetail, ServiceSlug } from "./types";

export { serviceDetailsBySlug };

export type { ServiceCatalogItem, ServiceDetail, ServiceSlug } from "@/data/services/types";
export { services };

const slugSet = new Set(services.map((s) => s.slug));

export function isServiceSlug(value: string): value is ServiceSlug {
  return slugSet.has(value as ServiceSlug);
}

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  if (!isServiceSlug(slug)) {
    return undefined;
  }
  return serviceDetailsBySlug[slug];
}

export function getAllServiceSlugs(): ServiceSlug[] {
  return services.map((s) => s.slug);
}