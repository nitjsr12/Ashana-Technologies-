"use client";

import { MessageCircle } from "lucide-react";
import { getConsultationUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppFloatingButtonProps = {
  className?: string;
};

export function WhatsAppFloatingButton({
  className,
}: WhatsAppFloatingButtonProps) {
  const href = getConsultationUrl();

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[55] inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full border border-neon/40 bg-background/90 px-4 py-3 text-sm font-medium text-white shadow-[0_0_32px_rgba(163,255,18,0.2)] backdrop-blur-md transition-[transform,box-shadow] hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(163,255,18,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]",
        className,
      )}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="size-5 text-neon" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}