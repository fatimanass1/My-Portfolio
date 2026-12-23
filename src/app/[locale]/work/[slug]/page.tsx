import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CvViewerRoot } from "@/features/cv-viewer";
import { ClientEffects, ScrollProgress } from "@/features/effects";
import { Header } from "@/features/navigation";
import { QuickContact } from "@/features/quick-contact";
import { CaseStudyPage, getProject, projectSlugs, shareImages } from "@/features/work";
import { pageMetadata } from "@/i18n/page-metadata";
import { SkipLink } from "@/shared/components/skip-link";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const [t, common, locale] = await Promise.all([getTranslations("work"), getTranslations("common"), getLocale()]);
  const image = shareImages[project.slug][locale];

  return pageMetadata({
    locale,
    path: `/work/${project.slug}`,
    title: `${t(`projects.${project.slug}.title`)} — ${common("name")}`,
    description: t(`projects.${project.slug}.desc`),
    siteName: common("name"),
    image: { url: image.src, width: image.width, height: image.height },
    type: "article",
  });
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      <SkipLink />
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <QuickContact />
      <Header subpage />
      <CaseStudyPage project={project} />
      <CvViewerRoot />
      <ClientEffects />
    </>
  );
}
