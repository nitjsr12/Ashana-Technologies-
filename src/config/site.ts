/**
 * Single source of truth for brand, contact, and SEO defaults.
 * Components must read from here. Do not hardcode the WhatsApp number elsewhere.
 *
 * Set the WhatsApp number as digits with country code, no plus or spaces.
 * Example: 919876543210
 * An environment variable overrides the value in this file when it is present.
 */

const whatsappFromEnv = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\s+/g, "");
const emailFromEnv = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
const urlFromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig = {
  name: "Ashana Technologies",
  tagline: "We Engineer Digital Growth.",
  description:
    "Ashana Technologies builds websites, mobile apps, e-commerce, and custom software, with SEO, interface design, and AI automation for businesses in India and worldwide.",
  url: urlFromEnv || "http://localhost:3000",
  whatsappNumber: whatsappFromEnv || "",
  email: emailFromEnv || "",
  location: "India",
  social: {
    linkedin: "",
    instagram: "",
    x: "",
  },
  seo: {
    title: "Ashana Technologies | We Engineer Digital Growth.",
    titleTemplate: "%s | Ashana Technologies",
    description:
      "Ashana Technologies builds websites, mobile apps, e-commerce, and custom software, with SEO, interface design, and AI automation for businesses in India and worldwide.",
    keywords: [
      "Ashana Technologies",
      "website development",
      "SEO",
      "digital marketing",
      "mobile app development",
      "AI automation",
      "e-commerce development",
      "custom software",
      "UI UX design",
      "India",
    ],
  },
} as const;

export function getSiteUrl(): URL {
  try {
    return new URL(siteConfig.url);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function getSocialLinks(): { label: string; href: string }[] {
  const links = [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "Instagram", href: siteConfig.social.instagram },
    { label: "X", href: siteConfig.social.x },
  ];

  return links.filter((link) => link.href.length > 0);
}
