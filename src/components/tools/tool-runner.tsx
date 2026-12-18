"use client";

import { useEffect, useState } from "react";
import type { ToolComponent } from "@/tools/registry";
import { getToolLoader, isRegisteredTool } from "@/tools/registry";

type ToolRunnerProps = {
  slug: string;
};

export function ToolRunner({ slug }: ToolRunnerProps) {
  if (!isRegisteredTool(slug)) {
    return <p className="text-sm text-destructive">This tool is not available.</p>;
  }
  return <ToolLoader key={slug} slug={slug} />;
}

function ToolLoader({ slug }: ToolRunnerProps) {
  const [Tool, setTool] = useState<ToolComponent | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getToolLoader(slug)!()
      .then((component) => {
        if (!cancelled) setTool(() => component);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load tool.");
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }
  if (!Tool) {
    return <p className="text-sm text-muted-foreground">Loading tool…</p>;
  }
  return <Tool />;
}