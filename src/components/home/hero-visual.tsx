"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { HeroVisualFallback } from "@/components/home/hero-visual-fallback";

const HeroOrbScene = dynamic(
  () =>
    import("@/components/home/hero-orb-scene").then((mod) => mod.HeroOrbScene),
  {
    ssr: false,
    loading: () => <HeroVisualFallback />,
  },
);

function subscribeMedia(callback: () => void) {
  const narrow = window.matchMedia("(max-width: 1023px)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = () => callback();
  narrow.addEventListener("change", onChange);
  reduced.addEventListener("change", onChange);
  return () => {
    narrow.removeEventListener("change", onChange);
    reduced.removeEventListener("change", onChange);
  };
}

function getUseCssFallback(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(max-width: 1023px)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return true;
}

export function HeroVisual() {
  const useCssFallback = useSyncExternalStore(
    subscribeMedia,
    getUseCssFallback,
    getServerSnapshot,
  );

  if (useCssFallback) {
    return <HeroVisualFallback />;
  }

  return (
    <div className="relative aspect-[4/5] w-full max-w-md justify-self-center lg:max-w-none">
      <HeroFloatingLabels />
      <div className="hero-grid absolute inset-0 rounded-2xl border border-border/60 bg-card/20" />
      <div className="hero-glow absolute inset-0 rounded-2xl" />
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <HeroOrbScene />
      </div>
    </div>
  );
}

function HeroFloatingLabels() {
  const floatingLabels = [
    { text: "Next.js", className: "left-[8%] top-[18%]" },
    { text: "React", className: "right-[10%] top-[22%]" },
    { text: "TypeScript", className: "left-[12%] bottom-[28%]" },
    { text: "R3F", className: "right-[14%] bottom-[32%]" },
    { text: "SEO", className: "left-[42%] top-[10%]" },
  ];

  return (
    <>
      {floatingLabels.map((label) => (
        <span
          key={label.text}
          className={`hero-float-label absolute font-mono text-[10px] tracking-[0.16em] text-cyan/90 uppercase sm:text-[11px] ${label.className}`}
        >
          {label.text}
        </span>
      ))}
    </>
  );
}