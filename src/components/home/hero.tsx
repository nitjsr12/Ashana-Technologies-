"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/home/hero-visual";
import { Magnetic } from "@/components/motion/magnetic";
import { SplitHeading } from "@/components/motion/split-heading";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      data-hero
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden sm:min-h-[calc(100svh-4.5rem)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-ambient absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:pb-28">
        <div data-hero-copy className="relative z-10 min-w-0">
          <p className="font-mono text-[11px] tracking-[0.24em] text-cyan uppercase">
            Digital innovation studio
          </p>
          {reduced ? (
            <h1 className="mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] font-medium tracking-[-0.05em] text-white">
              We Engineer
              <span className="mt-1 block">
                Digital Growth
                <span className="text-neon">.</span>
              </span>
            </h1>
          ) : (
            <SplitHeading
              className="mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] font-medium tracking-[-0.05em] text-white"
              lines={["We Engineer", "Digital Growth."]}
              accentLineIndex={1}
            />
          )}
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            We transform ambitious ideas into powerful websites, applications
            and intelligent digital experiences.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <WhatsAppLink intent="consultation" className="neon-cta">
                Start Your Project
                <ArrowUpRight aria-hidden="true" />
              </WhatsAppLink>
            </Magnetic>
            <Magnetic strength={0.15}>
              <Link
                href="/portfolio"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "neon-outline-cta h-11 rounded-sm px-5",
                )}
              >
                Explore Our Work
              </Link>
            </Magnetic>
          </div>
          <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            {siteConfig.name} · {siteConfig.location} & worldwide
          </p>
        </div>

        <motion.div
          data-hero-visual
          initial={reduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <a
        href="#trust"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <ArrowDown className="hero-scroll-icon size-4" aria-hidden />
      </a>
    </section>
  );
}