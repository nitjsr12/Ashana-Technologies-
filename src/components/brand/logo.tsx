import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("flex min-w-0 items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="size-8 shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          fill="#121923"
          stroke="rgba(255,255,255,0.16)"
        />
        <path
          d="M8 23.5 L16 8.5 L24 23.5"
          fill="none"
          stroke="#A3FF12"
          strokeWidth="1.75"
        />
        <path d="M11.2 18.5 H20.8" stroke="#00E5FF" strokeWidth="1.75" />
      </svg>
      <span className="min-w-0 leading-none">
        <span className="block truncate font-display text-[0.82rem] font-semibold tracking-[0.16em] text-white">
          ASHANA
        </span>
        <span className="mt-1 block truncate font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
