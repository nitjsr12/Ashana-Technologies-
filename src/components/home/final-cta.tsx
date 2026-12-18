import { ArrowUpRight } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function FinalCta() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-12 sm:px-10 sm:py-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            aria-hidden
          >
            <div className="hero-glow absolute inset-0 rounded-2xl" />
          </div>
          <div className="relative max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
              Next step
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-medium tracking-[-0.03em] text-white sm:text-4xl">
              Ready to Build Something Extraordinary?
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Tell us what you are building. We will reply on WhatsApp with
              questions, a realistic timeline, and how Ashana can help.
            </p>
            <WhatsAppLink intent="general" className="mt-8">
              Start a WhatsApp Conversation
              <ArrowUpRight aria-hidden />
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}