import { SectionShell } from "@/components/sections/section-shell";
import { techStackGroups } from "@/data/tech-stack";

export function TechStackSection() {
  return (
    <SectionShell
      eyebrow="Stack"
      reveal
      title="Technology we work with"
      description="Modern tooling chosen for speed, maintainability, and experiences that feel alive—without sacrificing accessibility."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {techStackGroups.map((group) => (
          <div
            key={group.label}
            className="rounded-lg border border-border bg-secondary/30 p-6"
          >
            <h3 className="font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">
              {group.label}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border bg-card px-3 py-1.5 text-sm text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}