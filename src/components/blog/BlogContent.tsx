import type { ReactNode } from "react";

type BlogContentProps = {
  children: ReactNode;
};

export function BlogContent({ children }: BlogContentProps) {
  return (
    <div className="blog-prose mx-auto max-w-3xl min-w-0">{children}</div>
  );
}