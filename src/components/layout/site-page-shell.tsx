import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

type SitePageShellProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function SitePageShell({
  title,
  description,
  children,
}: SitePageShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        {siteConfig.name}
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] text-white">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
        {description}
      </p>
      {children ? <div className="mt-10">{children}</div> : null}
    </div>
  );
}