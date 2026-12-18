import { siteConfig } from "@/config/site";

export const whatsappIntents = [
  "general",
  "website",
  "seo",
  "app",
  "ai",
  "ecommerce",
  "software",
  "uiux",
  "pricing",
  "consultation",
] as const;

export type WhatsAppIntent = (typeof whatsappIntents)[number];

const intentServiceLabels: Record<WhatsAppIntent, string> = {
  general: "services",
  website: "Website Development",
  seo: "SEO and Digital Marketing",
  app: "Mobile App Development",
  ai: "AI Automation",
  ecommerce: "E-commerce Development",
  software: "Custom Software Development",
  uiux: "UI/UX Design",
  pricing: "pricing and packages",
  consultation: "a free consultation",
};

export type StructuredEnquiryOptions = {
  /** Primary line in “I am interested in your … service.” */
  topic: string;
  /** Optional extra context (article title, tool name, portfolio project, etc.). */
  contextLines?: string[];
};

/** Shared WhatsApp enquiry template with fill-in fields for the user. */
export function buildStructuredEnquiryMessage(
  options: StructuredEnquiryOptions,
): string {
  const contextBlock =
    options.contextLines && options.contextLines.length > 0
      ? `\n${options.contextLines.join("\n")}\n`
      : "\n";

  return `Hi ${siteConfig.name},

I am interested in your ${options.topic}.${contextBlock}
Name:
Company:
Project details:
Budget:
Timeline:

Please share more details.`;
}

function generalEnquiryMessage(): string {
  return `Hi ${siteConfig.name},

I have a general enquiry.

Name:
Company:
Project details:
Budget:
Timeline:

Please share more details.`;
}

function messageForIntent(intent: WhatsAppIntent): string {
  if (intent === "general") {
    return generalEnquiryMessage();
  }
  if (intent === "pricing") {
    return buildStructuredEnquiryMessage({
      topic: intentServiceLabels.pricing,
      contextLines: ["Package or tier (if known):"],
    });
  }
  if (intent === "consultation") {
    return buildStructuredEnquiryMessage({
      topic: intentServiceLabels.consultation,
    });
  }
  return buildStructuredEnquiryMessage({
    topic: `${intentServiceLabels[intent]} service`,
  });
}

const whatsappMessages = Object.fromEntries(
  whatsappIntents.map((intent) => [intent, messageForIntent(intent)]),
) as Record<WhatsAppIntent, string>;

/** Digits only, including country code. Empty when the number is not set. */
export function getWhatsAppNumber(): string {
  return siteConfig.whatsappNumber.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  const number = getWhatsAppNumber();
  return number.length >= 8 && number.length <= 15;
}

export function getWhatsAppMessage(intent: WhatsAppIntent): string {
  return whatsappMessages[intent];
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

/**
 * https://wa.me/COUNTRYCODE_NUMBER?text=ENCODED_MESSAGE
 * Returns null until a valid number is set in src/config/site.ts.
 */
export function getWhatsAppUrl(intent: WhatsAppIntent): string | null {
  return buildWhatsAppUrl(getWhatsAppMessage(intent));
}

export function getGeneralEnquiryUrl(): string | null {
  return buildWhatsAppUrl(generalEnquiryMessage());
}

export function getConsultationUrl(): string | null {
  return getWhatsAppUrl("consultation");
}

export function getServiceEnquiryMessage(
  serviceName: string,
  contextLines?: string[],
): string {
  return buildStructuredEnquiryMessage({
    topic: serviceName,
    contextLines,
  });
}

export function getServiceEnquiryUrl(
  serviceName: string,
  contextLines?: string[],
): string | null {
  return buildWhatsAppUrl(getServiceEnquiryMessage(serviceName, contextLines));
}

export function getPricingEnquiryMessage(
  serviceLine: string,
  packageName: string,
): string {
  return buildStructuredEnquiryMessage({
    topic: `${serviceLine} — ${packageName} package`,
    contextLines: [
      `Service line: ${serviceLine}`,
      `Package: ${packageName}`,
    ],
  });
}

export function getPricingEnquiryUrl(
  serviceLine: string,
  packageName: string,
): string | null {
  return buildWhatsAppUrl(getPricingEnquiryMessage(serviceLine, packageName));
}

export function getBlogEnquiryMessage(articleTitle: string): string {
  return buildStructuredEnquiryMessage({
    topic: "services discussed in your blog",
    contextLines: [`Article I was reading: ${articleTitle}`],
  });
}

export function getBlogEnquiryUrl(articleTitle: string): string | null {
  return buildWhatsAppUrl(getBlogEnquiryMessage(articleTitle));
}

export function getToolEnquiryMessage(toolName: string): string {
  return buildStructuredEnquiryMessage({
    topic: "a project after using your free tools",
    contextLines: [`Tool I used: ${toolName}`],
  });
}

export function getToolEnquiryUrl(toolName: string): string | null {
  return buildWhatsAppUrl(getToolEnquiryMessage(toolName));
}

export function getPortfolioEnquiryMessage(projectTitle: string): string {
  return buildStructuredEnquiryMessage({
    topic: "a project similar to your portfolio work",
    contextLines: [`Portfolio reference: ${projectTitle}`],
  });
}

export function getPortfolioEnquiryUrl(projectTitle: string): string | null {
  return buildWhatsAppUrl(getPortfolioEnquiryMessage(projectTitle));
}

/** @deprecated Use getPricingEnquiryUrl — kept for existing imports. */
export function getPricingPackageWhatsAppUrl(
  serviceLine: string,
  packageName: string,
): string | null {
  return getPricingEnquiryUrl(serviceLine, packageName);
}

/**
 * Opens WhatsApp in a new tab (client only). Pass a full wa.me URL or plain message text.
 */
export function openWhatsApp(urlOrMessage: string): void {
  if (typeof window === "undefined") return;
  const href = urlOrMessage.startsWith("http")
    ? urlOrMessage
    : buildWhatsAppUrl(urlOrMessage);
  if (!href) return;
  window.open(href, "_blank", "noopener,noreferrer");
}