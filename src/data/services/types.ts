import type { WhatsAppIntent } from "@/lib/whatsapp";

export type ServiceSlug =
  | "website-development"
  | "seo-digital-marketing"
  | "mobile-app-development"
  | "ai-automation"
  | "ecommerce-development"
  | "custom-software"
  | "ui-ux-design";

export type ServiceCatalogItem = {
  slug: ServiceSlug;
  title: string;
  summary: string;
  whatsappIntent: WhatsAppIntent;
};

export type ServiceRelatedProject = {
  title: string;
  category: string;
  summary: string;
  tags: string[];
};

export type ServiceDetailSection = {
  title: string;
  description?: string;
  items: { title: string; body: string }[];
};

export type ServiceLayoutVariant =
  | "bento"
  | "editorial"
  | "split"
  | "panels"
  | "stacked"
  | "timeline"
  | "studio";

export type ServiceDetail = ServiceCatalogItem & {
  layout: ServiceLayoutVariant;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlight: string;
    description: string;
    highlights: string[];
  };
  introduction: {
    title: string;
    paragraphs: string[];
  };
  problems: ServiceDetailSection;
  solutions: ServiceDetailSection;
  features: { title: string; body: string }[];
  technologies: string[];
  process: { step: string; detail: string }[];
  benefits: { title: string; body: string }[];
  relatedProjects: ServiceRelatedProject[];
  faqs: { question: string; answer: string }[];
};