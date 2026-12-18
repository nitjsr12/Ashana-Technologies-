import { getSiteUrl, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import type { FaqItem } from "@/data/faqs";
import type { PortfolioProject } from "@/data/portfolio";
import { getWhatsAppNumber, isWhatsAppConfigured } from "@/lib/whatsapp";

const ORG_ID = `${getSiteUrl()}#organization`;
const WEBSITE_ID = `${getSiteUrl()}#website`;

function sameAsLinks(): string[] {
  return [
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
    siteConfig.social.x,
  ].filter((href) => href.length > 0);
}

function contactPoints() {
  const points: Record<string, unknown>[] = [];
  if (siteConfig.email) {
    points.push({
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.email,
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    });
  }
  if (isWhatsAppConfigured()) {
    points.push({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${getWhatsAppNumber()}`,
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    });
  }
  return points;
}

/** Root layout: Organization, ProfessionalService, and WebSite. */
export function getSiteJsonLdGraph() {
  const url = getSiteUrl().toString();
  const sameAs = sameAsLinks();

  const organization = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    ...(isWhatsAppConfigured() ? { telephone: `+${getWhatsAppNumber()}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    contactPoint: contactPoints(),
  };

  const professionalService = {
    "@type": "ProfessionalService",
    "@id": `${url}#professional-service`,
    name: siteConfig.name,
    url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    parentOrganization: { "@id": ORG_ID },
    areaServed: ["India", "Worldwide"],
    location: {
      "@type": "Place",
      name: siteConfig.location,
    },
    knowsAbout: services.map((service) => service.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.name} services`,
      itemListElement: services.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${url}/services#${service.slug}`,
          provider: { "@id": ORG_ID },
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, professionalService, website],
  };
}

/** @deprecated Use getSiteJsonLdGraph — kept for compatibility. */
export function getOrganizationJsonLd() {
  return getSiteJsonLdGraph();
}

export function getFaqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getServiceItemListJsonLd() {
  const base = getSiteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${base}/services#${service.slug}`,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        provider: { "@id": ORG_ID },
        areaServed: ["India", "Worldwide"],
      },
    })),
  };
}

export function getCreativeWorkJsonLd(project: PortfolioProject) {
  const url = new URL(`/portfolio/${project.slug}`, getSiteUrl()).toString();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url,
    image: new URL(project.coverImage, getSiteUrl()).toString(),
    creator: {
      "@type": "Organization",
      "@id": ORG_ID,
    },
    keywords: project.technologies.join(", "),
  };
}

export function getSoftwareApplicationJsonLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input.name,
    description: input.description,
    url: new URL(input.path, getSiteUrl()).toString(),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    provider: { "@id": ORG_ID },
  };
}