"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/hooks/use-motion-preference";

type HomeMotionProps = {
  children: ReactNode;
};

export function HomeMotion({ children }: HomeMotionProps) {
  const { premiumMotion, isNarrow } = useMotionPreference();

  useEffect(() => {
    if (!premiumMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
        const header = section.querySelector("[data-reveal-header]");
        const body = section.querySelector("[data-reveal-body]");
        const targets = [header, body].filter(Boolean);
        if (!targets.length) return;

        gsap.from(targets, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-animate-heading]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger-card]").forEach((card, i) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      const heroCopy = document.querySelector("[data-hero-copy]");
      const heroVisual = document.querySelector("[data-hero-visual]");
      if (heroCopy && heroVisual) {
        gsap.to(heroCopy, {
          y: 48,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(heroVisual, {
          y: -32,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero]",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const img = el.querySelector("img");
        const amount = Number(el.dataset.parallax ?? 0.06);
        if (!img) return;
        gsap.to(img, {
          yPercent: amount * 100,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      if (!isNarrow) {
        const track = document.querySelector("[data-horizontal-track]");
        const panel = document.querySelector("[data-horizontal-panel]");
        if (track && panel) {
          const scrollDistance = track.scrollWidth - panel.clientWidth;
          if (scrollDistance > 0) {
            gsap.to(track, {
              x: -scrollDistance,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                pin: true,
                scrub: 1,
                start: "top top",
                end: () => `+=${scrollDistance}`,
                invalidateOnRefresh: true,
              },
            });
          }
        }
      }
    });

    return () => ctx.revert();
  }, [premiumMotion, isNarrow]);

  return <>{children}</>;
}