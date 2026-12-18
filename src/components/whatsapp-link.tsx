import type { ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import {
  buildWhatsAppUrl,
  getWhatsAppUrl,
  type WhatsAppIntent,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppLinkProps = VariantProps<typeof buttonVariants> & {
  intent: WhatsAppIntent;
  children: ReactNode;
  className?: string;
  /** Overrides the default intent message when set. */
  message?: string;
};

export function WhatsAppLink({
  intent,
  message,
  children,
  className,
  variant = "default",
  size = "lg",
}: WhatsAppLinkProps) {
  const href = message ? buildWhatsAppUrl(message) : getWhatsAppUrl(intent);
  const classes = cn(
    buttonVariants({ variant, size }),
    "h-11 rounded-sm px-4 font-medium disabled:cursor-not-allowed disabled:!opacity-100 sm:px-5",
    className,
  );

  if (!href) {
    return (
      <button type="button" className={classes} disabled>
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}