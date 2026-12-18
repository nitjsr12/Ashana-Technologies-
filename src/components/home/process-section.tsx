import { SectionShell } from "@/components/sections/section-shell";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <SectionShell
      eyebrow="Process"
      reveal
      title="From discovery to growth"
      description="A clear sequence so you always know what we are doing, what we need from you, and what ships next."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, index) => (
          <li
            key={step.step}
            className="relative rounded-lg border border-border bg-card p-6"
          >
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-medium text-white">{step.step}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {step.summary}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 font-mono text-[11px] tracking-[0.16em] text-cyan uppercase">
        Discover → Strategy → Design → Develop → Launch → Grow
      </p>
    </SectionShell>
  );
}