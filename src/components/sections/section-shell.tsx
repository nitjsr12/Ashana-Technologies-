import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  /** Enables GSAP scroll reveals via HomeMotion. */
  reveal?: boolean;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  headerClassName,
  reveal = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-reveal={reveal ? "" : undefined}
      className={cn("border-t border-border", className)}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <header
          data-reveal-header={reveal ? "" : undefined}
          className={cn("max-w-2xl", headerClassName)}
        >
          {eyebrow ? (
            <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            data-animate-heading={reveal ? "" : undefined}
            className="mt-4 text-3xl leading-tight font-medium tracking-[-0.03em] text-white sm:text-4xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {description}
            </p>
          ) : null}
        </header>
        <div
          data-reveal-body={reveal ? "" : undefined}
          className="mt-10 lg:mt-14"
        >
          {children}
        </div>
      </div>
    </section>
  );
}