import type { Metadata } from "next";
import { ToolsHub } from "@/components/tools/tools-hub";
import { siteConfig } from "@/config/site";
import { freeToolsCatalog } from "@/data/free-tools";

export const metadata: Metadata = {
  title: "Free Tools",
  description: `${freeToolsCatalog.length} free browser-based tools for SEO, developers, business, and marketing from ${siteConfig.name}. No login required.`,
};

export default function FreeToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Ashana tools
      </p>
      <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
        Free online tools hub
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
        {freeToolsCatalog.length} utilities that run entirely in your browser. No accounts, no
        server storage—search, filter, and open any tool instantly.
      </p>
      <div className="mt-12">
        <ToolsHub />
      </div>
    </div>
  );
}