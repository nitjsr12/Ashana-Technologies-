import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FreeToolDefinition } from "@/data/free-tools";
import { getCategoryLabel } from "@/data/free-tools";

type ToolCardProps = {
  tool: FreeToolDefinition;
};

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link
      href={`/free-tools/${tool.slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-neon/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
    >
      <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
        {getCategoryLabel(tool.categoryId)}
      </p>
      <h3 className="mt-2 text-lg font-medium text-white">{tool.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
        {tool.shortDescription}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm text-neon">
        Open tool
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}