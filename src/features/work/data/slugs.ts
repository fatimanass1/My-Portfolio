import { localePath, type Locale } from "@/i18n/routing";

/** Order = order on the page. Kept apart from projects.ts so small client code can use it without the project data. */
export const projectSlugs = ["innovate-iraq", "ictj", "assessiq", "hr-erp", "accounting", "loom"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export const isProjectSlug = (slug: string | null | undefined): slug is ProjectSlug =>
  projectSlugs.includes(slug as ProjectSlug);

/** The project's own page: "/work/loom" or "/ar/work/loom". */
export const casePath = (locale: Locale, slug: ProjectSlug) => localePath(locale, `/work/${slug}`);
