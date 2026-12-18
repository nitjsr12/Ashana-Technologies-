import { ArrowUpRight } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import {
  formatInr,
  formatUsd,
  getPricingLineTitle,
  type PricingPackage,
} from "@/data/pricing";
import { getPricingEnquiryMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type PricingPackageCardProps = {
  pkg: PricingPackage;
};

export function PricingPackageCard({ pkg }: PricingPackageCardProps) {
  const lineTitle = getPricingLineTitle(pkg.serviceId);
  const whatsappMessage = getPricingEnquiryMessage(lineTitle, pkg.name);
  return (
    <article
      className={cn(
        "flex flex-col rounded-xl border bg-card p-6",
        pkg.highlighted
          ? "border-neon/40 shadow-[0_0_40px_rgba(163,255,18,0.08)]"
          : "border-border",
      )}
    >
      {pkg.highlighted ? (
        <p className="font-mono text-[10px] tracking-[0.18em] text-neon uppercase">
          Popular
        </p>
      ) : null}
      <h3 className="mt-1 text-xl font-medium text-white">{pkg.name}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {pkg.summary}
      </p>
      <div className="mt-5 border-t border-border pt-5">
        {pkg.price.isCustom ? (
          <p className="font-mono text-sm tracking-wide text-cyan uppercase">
            Custom quotation
          </p>
        ) : (
          <>
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Starting from
            </p>
            <p className="mt-2 text-2xl font-medium text-white">
              {pkg.price.inr != null ? formatInr(pkg.price.inr) : null}
            </p>
            {pkg.price.usd != null ? (
              <p className="mt-1 text-sm text-muted-foreground">
                ≈ {formatUsd(pkg.price.usd)} USD
              </p>
            ) : null}
          </>
        )}
      </div>
      <ul className="mt-5 flex-1 space-y-2">
        {pkg.features.map((feature) => (
          <li
            key={feature}
            className="text-sm leading-6 text-muted-foreground before:mr-2 before:text-neon before:content-['—']"
          >
            {feature}
          </li>
        ))}
      </ul>
      <dl className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Delivery</dt>
          <dd className="text-right text-white">{pkg.deliveryEstimate}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Support</dt>
          <dd className="text-right text-white">{pkg.support}</dd>
        </div>
      </dl>
      <WhatsAppLink
        intent="pricing"
        message={whatsappMessage}
        variant={pkg.highlighted ? "default" : "outline"}
        className="mt-6 w-full"
      >
        Enquire on WhatsApp
        <ArrowUpRight aria-hidden />
      </WhatsAppLink>
    </article>
  );
}