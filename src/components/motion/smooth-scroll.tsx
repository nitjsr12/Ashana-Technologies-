"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/hooks/use-motion-preference";

export function SmoothScroll() {
  const { enableLenis } = useMotionPreference();

  useEffect(() => {
    if (!enableLenis) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      smoothWheel: true,
      autoRaf: false,
    });

    document.documentElement.classList.add("lenis", "lenis-smooth");

    const onScroll = ({ scroll }: { scroll: number }) => {
      document.documentElement.dataset.scrolled =
        scroll > 24 ? "true" : "false";
      window.dispatchEvent(
        new CustomEvent("ashana-scroll", { detail: { scroll } }),
      );
    };

    lenis.on("scroll", onScroll);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (typeof value === "number") {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();

    return () => {
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      delete document.documentElement.dataset.scrolled;
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.scrollerProxy(document.documentElement, {});
    };
  }, [enableLenis]);

  return null;
}