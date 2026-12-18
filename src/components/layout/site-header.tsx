"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { mainNav, serviceNavLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const servicesMenuId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const sync = (scrollY?: number) => {
      setScrolled((scrollY ?? window.scrollY) > 24);
    };
    const onScroll = () => sync();
    const onAshana = (event: Event) => {
      const scroll = (event as CustomEvent<{ scroll: number }>).detail?.scroll;
      sync(typeof scroll === "number" ? scroll : undefined);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("ashana-scroll", onAshana);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("ashana-scroll", onAshana);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300",
          scrolled
            ? "border-b border-border/80 bg-background/75 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8">
          <Link
            href="/"
            aria-label="Ashana Technologies, home"
            className="relative z-10 min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Logo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {mainNav.map((item) => {
              if (item.label === "Services") {
                const active = isNavActive(pathname, "/services");
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={servicesOpen}
                      aria-controls={servicesMenuId}
                      className={cn(
                        "group inline-flex items-center gap-1 rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-white",
                        active && "text-white",
                      )}
                    >
                      <span className="relative">
                        {item.label}
                        <span
                          className={cn(
                            "absolute -bottom-1 left-0 h-px bg-neon transition-all duration-300",
                            active ? "w-full" : "w-0 group-hover:w-full",
                          )}
                        />
                      </span>
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-4 transition-transform duration-200",
                          servicesOpen && "rotate-180",
                        )}
                      />
                    </Link>
                    <AnimatePresence>
                      {servicesOpen ? (
                        <motion.div
                          id={servicesMenuId}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full left-1/2 z-50 w-[min(100vw-2rem,22rem)] -translate-x-1/2 pt-2"
                        >
                          <ul className="overflow-hidden rounded-lg border border-border bg-card/95 p-2 shadow-xl backdrop-blur-xl">
                            {serviceNavLinks.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-white"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                            <li className="mt-1 border-t border-border pt-1">
                              <Link
                                href="/services"
                                className="block rounded-md px-3 py-2 text-sm font-medium text-neon hover:bg-secondary"
                              >
                                View all services
                              </Link>
                            </li>
                          </ul>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              }

              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-white",
                    active && "text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute right-3 bottom-1 left-3 h-px bg-neon transition-all duration-300",
                      active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <WhatsAppLink
              intent="consultation"
              size="default"
              className="relative z-10 h-9 px-3 text-xs sm:h-11 sm:px-5 sm:text-sm"
            >
              <span className="sm:hidden">Talk</span>
              <span className="hidden sm:inline">Let&apos;s Talk</span>
            </WhatsAppLink>
            <button
              type="button"
              className="relative z-10 inline-flex size-10 items-center justify-center rounded-sm border border-border bg-card/50 text-white backdrop-blur-sm transition-colors hover:bg-card lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-primary-nav"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
              {mobileOpen ? (
                <X aria-hidden className="size-5" />
              ) : (
                <Menu aria-hidden className="size-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            aria-hidden
            onClick={closeMobile}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-primary-nav"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed inset-y-0 right-0 z-50 flex w-[min(100%,20rem)] flex-col border-l border-border bg-secondary/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile primary"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                Menu
              </span>
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-sm border border-border text-white"
                onClick={closeMobile}
              >
                <span className="sr-only">Close menu</span>
                <X aria-hidden className="size-4" />
              </button>
            </div>
            <ul className="flex-1 overflow-y-auto px-3 py-4">
              {mainNav.map((item, index) => {
                const active = isNavActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className={cn(
                        "flex items-center justify-between rounded-md px-3 py-3 text-base transition-colors",
                        active
                          ? "bg-card text-white"
                          : "text-muted-foreground hover:bg-card/60 hover:text-white",
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span className="size-1.5 rounded-full bg-neon" aria-hidden />
                      ) : null}
                    </Link>
                    {item.label === "Services" ? (
                      <ul className="mb-2 ml-3 space-y-1 border-l border-border pl-3">
                        {serviceNavLinks.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={closeMobile}
                              className="block py-2 text-sm text-muted-foreground hover:text-white"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </motion.li>
                );
              })}
            </ul>
            <div className="border-t border-border p-4">
              <WhatsAppLink intent="consultation" className="w-full">
                Let&apos;s Talk
              </WhatsAppLink>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <div className="h-16 shrink-0 sm:h-[4.5rem]" aria-hidden />
    </>
  );
}