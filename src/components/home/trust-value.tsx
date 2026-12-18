import { valuePillars } from "@/data/value-proposition";

export function TrustValue() {
  return (
    <section id="trust" data-reveal className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div data-reveal-header>
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
              Why teams choose us
            </p>
            <h2 className="mt-4 text-2xl leading-tight font-medium tracking-[-0.03em] text-white sm:text-3xl">
              Premium engineering without the agency theatre.
            </h2>
          </div>
          <ul data-reveal-body className="grid gap-px border border-border bg-border sm:grid-cols-3">
            {valuePillars.map((pillar) => (
              <li key={pillar.title} data-stagger-card className="bg-card px-5 py-6">
                <h3 className="text-sm font-medium text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}