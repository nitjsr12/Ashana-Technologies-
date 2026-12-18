import { getSiteUrl, siteConfig } from "@/config/site";

export type BreadcrumbItem = {
  name: string;
  href?: string;
};

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const base = getSiteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href
        ? { item: new URL(item.href, base).toString() }
        : {}),
    })),
  };
}

export function breadcrumbsWithHome(trail: BreadcrumbItem[]): BreadcrumbItem[] {
  return [{ name: "Home", href: "/" }, ...trail];
}

export function breadcrumbLabel(path: string): string {
  return `${path} — ${siteConfig.name}`;
}