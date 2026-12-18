import { ArrowUpRight } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getToolEnquiryMessage } from "@/lib/whatsapp";

type ToolEnquiryCtaProps = {
  toolName: string;
};

export function ToolEnquiryCta({ toolName }: ToolEnquiryCtaProps) {
  return (
    <aside className="mt-12 rounded-xl border border-border bg-secondary/40 p-6 sm:p-8">
      <h2 className="text-lg font-medium text-white">
        Need help implementing this?
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Our team builds production websites, SEO programmes, and apps for
        businesses in India and worldwide.
      </p>
      <WhatsAppLink
        intent="general"
        message={getToolEnquiryMessage(toolName)}
        variant="outline"
        className="mt-5"
      >
        Talk to Ashana on WhatsApp
        <ArrowUpRight aria-hidden />
      </WhatsAppLink>
    </aside>
  );
}