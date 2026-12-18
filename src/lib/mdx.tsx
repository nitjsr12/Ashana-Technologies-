import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import type { ReactNode } from "react";

const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-10 text-3xl font-medium tracking-tight text-white first:mt-0" {...props} />
  ),
  h2: (props) => (
    <h2 className="mt-10 scroll-mt-28 text-2xl font-medium tracking-tight text-white" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 scroll-mt-28 text-xl font-medium text-white" {...props} />
  ),
  p: (props) => <p className="mt-4 text-base leading-8 text-muted-foreground" {...props} />,
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-muted-foreground" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          className="text-neon underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? "#"} className="text-neon underline-offset-4 hover:underline" {...props}>
        {children}
      </Link>
    );
  },
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-neon/50 pl-4 text-muted-foreground italic"
      {...props}
    />
  ),
  code: ({ children, ...props }) => (
    <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-sm text-cyan" {...props}>
      {children}
    </code>
  ),
  pre: (props) => (
    <pre
      className="mt-4 overflow-x-auto rounded-lg border border-border bg-secondary/60 p-4 font-mono text-sm leading-6 text-white"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
};

export async function compileBlogPost(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
        ],
      },
    },
  });
  return content;
}