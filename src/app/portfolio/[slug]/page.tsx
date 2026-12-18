import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/portfolio/case-study";
import { siteConfig } from "@/config/site";
import {
  getAllPortfolioSlugs,
  getPortfolioCategoryLabel,
  getPortfolioProject,
} from "@/data/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPortfolioSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  const category = getPortfolioCategoryLabel(project.categoryId);
  return {
    title: project.title,
    description: `${project.excerpt} ${category} — ${project.workType} work by ${siteConfig.name}.`,
    openGraph: {
      title: project.title,
      description: project.excerpt,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function PortfolioCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) {
    notFound();
  }
  return <CaseStudy project={project} />;
}