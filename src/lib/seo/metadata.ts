import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";

type OgType = "website" | "article";

export type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: OgType;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  imagePath?: string;
  noIndex?: boolean;
};

function absoluteUrl(path: string): string {
  return new URL(path, getSiteUrl()).toString();
}

function resolveImage(imagePath?: string): string | undefined {
  if (!imagePath) return undefined;
  return absoluteUrl(imagePath);
}

export function createPageMetadata(input: PageMetadataInput): Metadata {
  const {
    title,
    description,
    path,
    keywords,
    ogType = "website",
    publishedTime,
    modifiedTime,
    authors,
    imagePath = "/opengraph-image",
    noIndex,
  } = input;

  const canonical = path.startsWith("/") ? path : `/${path}`;
  const imageUrl = resolveImage(imagePath);

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      type: ogType,
      locale: "en_IN",
      url: canonical,
      siteName: siteConfig.name,
      title,
      description,
      ...(imageUrl ? { images: [{ url: imageUrl, alt: title }] } : {}),
      ...(ogType === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: authors ?? [siteConfig.name],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export function createHomeMetadata(): Metadata {
  const title = siteConfig.seo.title;
  const description = siteConfig.seo.description;
  const imageUrl = absoluteUrl("/opengraph-image");

  return {
    title: { absolute: title },
    description,
    keywords: [...siteConfig.seo.keywords],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: imageUrl, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: { index: true, follow: true },
  };
}

export function createNotFoundMetadata(): Metadata {
  return {
    title: "Page not found",
    description: `The requested page could not be found on ${siteConfig.name}.`,
    robots: { index: false, follow: true },
  };
}

export { absoluteUrl as toAbsoluteUrl };