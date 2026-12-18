"use client";

import { cn } from "@/lib/utils";

const floatingLabels = [
  { text: "Next.js", className: "left-[8%] top-[18%]" },
  { text: "React", className: "right-[10%] top-[22%]" },
  { text: "TypeScript", className: "left-[12%] bottom-[28%]" },
  { text: "Three.js", className: "right-[14%] bottom-[32%]" },
  { text: "SEO", className: "left-[42%] top-[10%]" },
];

export function HeroVisualFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full max-w-md justify-self-center lg:max-w-none",
        className,
      )}
      aria-hidden
    >
      <div className="hero-grid absolute inset-0 rounded-2xl border border-border/60 bg-card/30" />
      <div className="hero-glow absolute inset-0 rounded-2xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="hero-orb-fallback relative size-44 sm:size-52 lg:size-64">
          <div className="hero-orb-fallback-core absolute inset-4 rounded-full" />
          <div className="hero-orb-fallback-ring absolute inset-0 rounded-full border border-neon/30" />
        </div>
      </div>
      {floatingLabels.map((label) => (
        <span
          key={label.text}
          className={cn(
            "hero-float-label absolute font-mono text-[10px] tracking-[0.16em] text-cyan/90 uppercase sm:text-[11px]",
            label.className,
          )}
        >
          {label.text}
        </span>
      ))}
    </div>
  );
}