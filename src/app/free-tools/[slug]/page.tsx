import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolEnquiryCta } from "@/components/tools/tool-enquiry-cta";
import { RelatedTools } from "@/components/tools/related-tools";
import { ToolRunner } from "@/components/tools/tool-runner";
import {
  getAllToolSlugs,
  getCategoryLabel,
  getToolBySlug,
} from "@/data/free-tools";
import { siteConfig } from "@/config/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: tool.title,
    description: tool.description,
    keywords: [...tool.keywords, "free tool", siteConfig.name],
    openGraph: {
      title: `${tool.title} | Free Tools`,
      description: tool.shortDescription,
    },
  };
}

export default async function FreeToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <Link
        href="/free-tools"
        className="text-sm text-muted-foreground hover:text-white"
      >
        ← All free tools
      </Link>
      <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-cyan uppercase">
        {getCategoryLabel(tool.categoryId)}
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
        {tool.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
        {tool.description}
      </p>
      <div className="mt-10 rounded-xl border border-border bg-card/50 p-6 sm:p-8">
        <ToolRunner slug={slug} />
      </div>
      <RelatedTools slug={slug} />
      <ToolEnquiryCta toolName={tool.title} />
    </div>
  );
}