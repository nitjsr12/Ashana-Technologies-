"use client";

import { useEffect, useState } from "react";
import { useMotionPreference } from "@/hooks/use-motion-preference";

export function ScrollProgress() {
  const { premiumMotion } = useMotionPreference();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!premiumMotion) return;

    const setFromScroll = (scrollTop?: number) => {
      const doc = document.documentElement;
      const y = scrollTop ?? window.scrollY ?? doc.scrollTop;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
    };

    const onScroll = () => setFromScroll();
    const onAshanaScroll = (event: Event) => {
      const scroll = (event as CustomEvent<{ scroll: number }>).detail?.scroll;
      setFromScroll(typeof scroll === "number" ? scroll : undefined);
    };
    window.addEventListener("ashana-scroll", onAshanaScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    setFromScroll();

    return () => {
      window.removeEventListener("ashana-scroll", onAshanaScroll);
      window.removeEventListener("scroll", onScroll);
    };
  }, [premiumMotion]);

  if (!premiumMotion) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-neon to-cyan"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}