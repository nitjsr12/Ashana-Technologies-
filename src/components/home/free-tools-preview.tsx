import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/sections/section-shell";
import { getHomeToolsPreview, getCategoryLabel } from "@/data/free-tools";

export function FreeToolsPreview() {
  const preview = getHomeToolsPreview();

  return (
    <SectionShell
      id="tools"
      eyebrow="Free tools"
      reveal
      title="Browser-side utilities"
      description="Twenty free tools—SEO, developer, business, and marketing—run locally in your browser with no sign-up."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {preview.map((tool) => (
          <li key={tool.slug}>
            <Link
              href={`/free-tools/${tool.slug}`}
              className="block rounded-lg border border-border bg-secondary/30 p-5 transition-colors hover:border-neon/30"
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                {getCategoryLabel(tool.categoryId)}
              </p>
              <h3 className="mt-2 text-base font-medium text-white">{tool.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {tool.shortDescription}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/free-tools"
        className="mt-8 inline-flex items-center gap-2 rounded-sm border border-border bg-card px-5 py-3 text-sm font-medium text-white transition-colors hover:border-neon/40 hover:text-neon"
      >
        Explore all 20 free tools
        <ArrowUpRight className="size-4" />
      </Link>
    </SectionShell>
  );
}