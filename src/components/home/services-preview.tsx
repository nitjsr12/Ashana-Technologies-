"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/sections/section-shell";
import { homeServiceSlugs } from "@/data/home-services";
import { services } from "@/data/services";

const previewServices = homeServiceSlugs
  .map((slug) => services.find((s) => s.slug === slug))
  .filter((s): s is (typeof services)[number] => Boolean(s));

export function ServicesPreview() {
  return (
    <SectionShell
      id="services"
      eyebrow="Services"
      title="What we build"
      description="Six core practices—each scoped to your business, designed for clarity, and engineered to perform in production."
      headerClassName="lg:max-w-xl"
      reveal
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {previewServices.map((service, index) => (
          <div key={service.slug} data-stagger-card>
            <Link
              href={`/services#${service.slug}`}
              className="neon-card group flex h-full flex-col rounded-lg border border-border bg-card p-6"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-cyan">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-white">
                {service.title === "E-commerce Development"
                  ? "E-commerce"
                  : service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {service.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-neon">
                Learn more
                <ArrowUpRight className="icon-nudge size-4" />
              </span>
            </Link>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <Link
          href="/services"
          className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase underline-offset-4 transition-colors hover:text-white hover:underline"
        >
          View all services including UI/UX design
        </Link>
      </div>
    </SectionShell>
  );
}