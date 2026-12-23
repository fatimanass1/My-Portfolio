import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { localeHome } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { JsonLd } from "@/shared/components/json-ld";
import { personId } from "@/shared/components/structured-data";
import { nextProject, type Project } from "../data/projects";
import { casePath } from "../data/slugs";
import { CaseCounter } from "./case-counter";
import { CasePageHistory } from "./case-page-history";
import { CaseStudyArticle } from "./case-study-article";
import s from "./case-study.module.css";
import { NextCase } from "./next-case";

/** A project's own page (/work/loom): the same case study as the overlay, for shared links and search engines. */
export async function CaseStudyPage({ project }: { project: Project }) {
  const [t, locale] = await Promise.all([getTranslations("work"), getLocale()]);
  const next = nextProject(project);

  return (
    <main id="main" tabIndex={-1} className={cn(s.body, "scroll-mt-[120px] outline-none")}>
      <CasePageHistory />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: t(`projects.${project.slug}.title`),
          description: t(`projects.${project.slug}.desc`),
          url: siteConfig.url + casePath(locale, project.slug),
          image: siteConfig.url + project.cover.src,
          dateCreated: project.year,
          inLanguage: locale,
          keywords: project.tags.join(", "),
          author: { "@type": "Person", "@id": personId, name: siteConfig.profile.names[locale] },
        }}
      />
      <div className="flex items-center justify-between gap-4">
        <Link className={s.x} href={`${localeHome(locale)}#work`}>
          <ArrowLeft className="flip" size={18} aria-hidden />
          {t("case.back")}
        </Link>
        <CaseCounter project={project} />
      </div>
      <CaseStudyArticle project={project} />
      <Link className={s.next} href={casePath(locale, next.slug)}>
        <NextCase project={next} />
      </Link>
    </main>
  );
}
