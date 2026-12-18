"use client";

import type { ReactNode } from "react";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

type MotionProviderProps = {
  children: ReactNode;
};

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      {children}
    </>
  );
}