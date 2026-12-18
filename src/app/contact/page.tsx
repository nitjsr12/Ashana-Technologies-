import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SitePageShell } from "@/components/layout/site-page-shell";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} on WhatsApp for enquiries, quotes, and consultations.`,
};

export default function ContactPage() {
  return (
    <SitePageShell
      title="Contact"
      description="We respond on WhatsApp. No contact forms and no leads stored on this website."
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <WhatsAppLink intent="general">
          General enquiry
          <ArrowUpRight aria-hidden />
        </WhatsAppLink>
        <WhatsAppLink intent="consultation" variant="outline">
          Free consultation
        </WhatsAppLink>
        <WhatsAppLink intent="pricing" variant="outline">
          Pricing enquiry
        </WhatsAppLink>
      </div>
      {siteConfig.email ? (
        <p className="mt-8 text-sm text-muted-foreground">
          Email:{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-white underline-offset-4 hover:underline"
          >
            {siteConfig.email}
          </a>
        </p>
      ) : null}
    </SitePageShell>
  );
}