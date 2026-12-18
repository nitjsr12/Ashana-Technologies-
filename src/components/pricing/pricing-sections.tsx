import {
  getPackagesForService,
  pricingServiceLines,
} from "@/data/pricing";
import { PricingPackageCard } from "@/components/pricing/pricing-package-card";

export function PricingSections() {
  return (
    <div className="space-y-20">
      {pricingServiceLines.map((line) => {
        const packages = getPackagesForService(line.id);
        return (
          <section key={line.id} id={line.id} className="scroll-mt-28">
            <header className="max-w-2xl">
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
                {line.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                {line.description}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground/90">
                {line.disclaimer}
              </p>
            </header>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {packages.map((pkg) => (
                <PricingPackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}