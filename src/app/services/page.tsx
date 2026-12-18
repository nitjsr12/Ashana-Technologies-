import type { Metadata } from "next";
import { SitePageShell } from "@/components/layout/site-page-shell";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: `Services from ${siteConfig.name}: websites, SEO, mobile apps, e-commerce, custom software, UI/UX, and AI automation.`,
};

export default function ServicesPage() {
  return (
    <SitePageShell
      title="Services"
      description="Seven practices under one roof. Select a capability below or message us on WhatsApp to scope your project."
    >
      <ul className="divide-y divide-border border-y border-border">
        {services.map((service) => (
          <li
            key={service.slug}
            id={service.slug}
            className="scroll-mt-28 py-8 first:pt-8"
          >
            <h2 className="text-2xl font-medium text-white">{service.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              {service.summary}
            </p>
            <WhatsAppLink
              intent={service.whatsappIntent}
              variant="outline"
              className="mt-5"
            >
              Discuss on WhatsApp
            </WhatsAppLink>
          </li>
        ))}
      </ul>
    </SitePageShell>
  );
}