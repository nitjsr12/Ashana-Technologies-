"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/hooks/use-motion-preference";

export function CustomCursor() {
  const { enableCustomCursor } = useMotionPreference();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enableCustomCursor) return;

    document.body.classList.add("custom-cursor-active");

    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, select, label",
      );
      document.body.dataset.cursor = interactive ? "hover" : "default";
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      delete document.body.dataset.cursor;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [enableCustomCursor]);

  if (!enableCustomCursor) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="ashana-cursor-ring pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={dotRef}
        className="ashana-cursor-dot pointer-events-none fixed top-0 left-0 z-[71] -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
}