"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMotionPreference } from "@/hooks/use-motion-preference";

type SplitHeadingProps = {
  lines: string[];
  className?: string;
  accentLineIndex?: number;
};

export function SplitHeading({
  lines,
  className,
  accentLineIndex,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { premiumMotion } = useMotionPreference();

  useEffect(() => {
    if (!premiumMotion || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".split-line", {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.15,
      });
    }, ref);
    return () => ctx.revert();
  }, [premiumMotion, lines]);

  return (
    <h1 ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden">
          <span
            className={`split-line block ${
              i === accentLineIndex ? "text-neon" : ""
            }`}
          >
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}