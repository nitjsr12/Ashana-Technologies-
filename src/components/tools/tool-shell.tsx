"use client";

import type { ReactNode } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ToolShellProps = {
  instructions: string;
  children: ReactNode;
  output?: string;
  error?: string | null;
  onReset?: () => void;
  outputLabel?: string;
  extraActions?: ReactNode;
};

export function ToolShell({
  instructions,
  children,
  output,
  error,
  onReset,
  outputLabel = "Output",
  extraActions,
}: ToolShellProps) {
  async function copyOutput() {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
    } catch {
      // fallback ignored
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-sm leading-7 text-muted-foreground">{instructions}</p>
      {children}
      {error ? (
        <p
          className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {output ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-[11px] tracking-[0.16em] text-cyan uppercase">
              {outputLabel}
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copyOutput}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
              >
                <Copy className="size-3.5" aria-hidden />
                Copy
              </button>
              {onReset ? (
                <button
                  type="button"
                  onClick={onReset}
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-1.5")}
                >
                  <RotateCcw className="size-3.5" aria-hidden />
                  Reset
                </button>
              ) : null}
              {extraActions}
            </div>
          </div>
          <pre className="max-h-96 overflow-auto rounded-lg border border-border bg-secondary/50 p-4 font-mono text-xs leading-6 text-white whitespace-pre-wrap break-all">
            {output}
          </pre>
        </div>
      ) : null}
      {!output && onReset ? (
        <button
          type="button"
          onClick={onReset}
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-1.5")}
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Reset
        </button>
      ) : null}
    </div>
  );
}

export function toolFieldClass() {
  return "w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-neon";
}

export function toolLabelClass() {
  return "mb-1.5 block font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase";
}