import { SectionShell } from "@/components/sections/section-shell";
import { whyAshana } from "@/data/why-ashana";

export function WhyAshanaSection() {
  return (
    <SectionShell
      eyebrow="Ashana"
      reveal
      title="Why choose Ashana"
      description="A single studio accountable for design, code, and the growth mechanics that surround them."
    >
      <dl className="grid gap-4 sm:grid-cols-2">
        {whyAshana.map((item) => (
          <div
            key={item.title}
            className="rounded-lg border border-border bg-card/60 p-6"
          >
            <dt className="text-base font-medium text-white">{item.title}</dt>
            <dd className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.body}
            </dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  );
}