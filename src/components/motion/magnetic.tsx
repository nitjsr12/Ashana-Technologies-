"use client";

import type { ReactNode } from "react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { useRef } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({
  children,
  className,
  strength = 0.25,
}: MagneticProps) {
  const { premiumMotion, finePointer } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);

  if (!premiumMotion || !finePointer) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        el.style.transition = "transform 0.12s ease-out";
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
      }}
      onMouseLeave={() => {
        const el = ref.current;
        if (!el) return;
        el.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
        el.style.transform = "translate3d(0, 0, 0)";
      }}
    >
      {children}
    </div>
  );
}