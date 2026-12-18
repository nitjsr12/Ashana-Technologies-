import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        404
      </p>
      <h1 className="mt-4 max-w-xl text-4xl leading-[0.95] text-white sm:text-6xl">
        This page is not in the system.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The address may have changed, or the page has not been published yet.
      </p>
      <Link
        href="/"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-8 h-11 w-fit rounded-sm px-5",
        )}
      >
        Return home
      </Link>
    </section>
  );
}
