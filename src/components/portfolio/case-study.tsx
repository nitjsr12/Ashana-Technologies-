import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { getPortfolioEnquiryMessage } from "@/lib/whatsapp";
import type { PortfolioProject } from "@/data/portfolio";
import { getPortfolioCategoryLabel } from "@/data/portfolio";

type CaseStudyProps = {
  project: PortfolioProject;
};

export function CaseStudy({ project }: CaseStudyProps) {
  const category = getPortfolioCategoryLabel(project.categoryId);

  return (
    <article>
      <div className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All projects
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan uppercase">
              {category}
            </span>
            <span className="rounded border border-border px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
              {project.workType} work
            </span>
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            {project.description}
          </p>
        </div>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative aspect-[21/9] overflow-hidden rounded-t-2xl border border-border">
            <Image
              src={project.coverImage}
              alt=""
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 1152px"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)] lg:gap-16 lg:py-20">
        <div className="min-w-0 space-y-12">
          <Section title="Challenge" body={project.challenge} />
          <Section title="Solution" body={project.solution} />
          <Section title="Results" body={project.results} />
          {project.gallery.length > 0 ? (
            <CaseStudyGallery images={project.gallery} title={project.title} />
          ) : null}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <CaseStudySidebar project={project} category={category} />
        </div>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-muted-foreground">{body}</p>
    </section>
  );
}

function CaseStudySidebar({
  project,
  category,
}: {
  project: PortfolioProject;
  category: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
        Project details
      </h2>
      <dl className="mt-4 space-y-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Category</dt>
          <dd className="mt-1 text-white">{category}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Type</dt>
          <dd className="mt-1 capitalize text-white">{project.workType} work</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Technologies</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-secondary px-2 py-1 font-mono text-[10px] text-white"
              >
                {tech}
              </span>
            ))}
          </dd>
        </div>
      </dl>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-neon hover:underline"
        >
          View live
          <ExternalLink className="size-4" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
      <WhatsAppLink
        intent="consultation"
        message={getPortfolioEnquiryMessage(project.title)}
        className="mt-6 w-full"
      >
        Discuss a similar project
        <ArrowUpRight aria-hidden />
      </WhatsAppLink>
    </div>
  );
}

function CaseStudyGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  return (
    <section>
      <h2 className="font-mono text-[11px] tracking-[0.22em] text-cyan uppercase">
        Gallery
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {images.map((src, i) => (
          <li
            key={src}
            className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border"
          >
            <Image
              src={src}
              alt={`${title} gallery image ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}