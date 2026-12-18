import Link from "next/link";
import { siteConfig, getSocialLinks } from "@/config/site";
import { mainNav, serviceNavLinks } from "@/data/navigation";
import { WhatsAppLink } from "@/components/whatsapp-link";

export function SiteFooter() {
  const year = 2026;
  const socialLinks = getSocialLinks();

  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))] lg:py-16">
        <div>
          <p className="font-display text-lg font-semibold tracking-[0.12em] text-white uppercase">
            Ashana Technologies
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            {siteConfig.tagline} Digital engineering for businesses in{" "}
            {siteConfig.location} and worldwide.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppLink intent="consultation" className="w-full sm:w-auto">
              Let&apos;s Talk
            </WhatsAppLink>
            <WhatsAppLink intent="general" variant="outline" className="w-full sm:w-auto">
              General enquiry
            </WhatsAppLink>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Services
          </p>
          <ul className="mt-4 space-y-2">
            {serviceNavLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>{siteConfig.location}</li>
            {siteConfig.email ? (
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-white underline-offset-4 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
            ) : null}
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {siteConfig.name}
          </p>
          <p>Frontend-only · Enquiries via WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}