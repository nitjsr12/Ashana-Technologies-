import { ArrowUpRight } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getBlogEnquiryMessage } from "@/lib/whatsapp";

type BlogEnquiryCtaProps = {
  articleTitle: string;
};

export function BlogEnquiryCta({ articleTitle }: BlogEnquiryCtaProps) {
  return (
    <aside className="mt-12 rounded-xl border border-neon/25 bg-card/60 p-6 sm:p-8">
      <p className="font-mono text-[10px] tracking-[0.2em] text-cyan uppercase">
        Next step
      </p>
      <h2 className="mt-3 text-xl font-medium text-white">
        Ready to scope your project?
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
        Message us on WhatsApp with your goals—we reply with clarifying questions
        and a proposed scope. No forms stored on this site.
      </p>
      <WhatsAppLink
        intent="consultation"
        message={getBlogEnquiryMessage(articleTitle)}
        className="mt-5"
      >
        Enquire on WhatsApp
        <ArrowUpRight aria-hidden />
      </WhatsAppLink>
    </aside>
  );
}