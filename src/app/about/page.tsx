import type { Metadata } from "next";
import Link from "next/link";
import { SitePageShell } from "@/components/layout/site-page-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — a digital innovation studio engineering growth for India and international businesses.`,
};

export default function AboutPage() {
  return (
    <SitePageShell
      title="About Ashana"
      description={`${siteConfig.name} is a frontend-first digital studio focused on websites, applications, search visibility, and AI automation. We work directly with founders and teams—no inflated case studies, no invented metrics.`}
    >
      <Link
        href="/contact"
        className="text-sm text-neon underline-offset-4 hover:underline"
      >
        Get in touch
      </Link>
    </SitePageShell>
  );
}