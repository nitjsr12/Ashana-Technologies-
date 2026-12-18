import { ToolCard } from "@/components/tools/tool-card";
import { getRelatedTools } from "@/data/free-tools";

type RelatedToolsProps = {
  slug: string;
};

export function RelatedTools({ slug }: RelatedToolsProps) {
  const related = getRelatedTools(slug);
  if (related.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-12">
      <h2 className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Related tools
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((tool) => (
          <li key={tool.slug}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>
    </section>
  );
}