import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkArticle } from "@/components/work/work-article";
import { projects } from "@/data/projects";

// Semua halaman project dibuat saat build. Slug yang tidak ada di data/projects.ts akan 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Page not found" };
  }

  const description = project.summary || undefined;

  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description,
      url: `/work/${project.slug}`,
      images: [
        { url: project.coverUrl, width: project.coverWidth, height: project.coverHeight, alt: project.coverAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
      images: [project.coverUrl],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) {
    notFound();
  }

  const next = projects.length > 1 ? (projects[(index + 1) % projects.length] ?? null) : null;

  return <WorkArticle project={project} backHref="/work" backLabel="← All work" next={next} />;
}
