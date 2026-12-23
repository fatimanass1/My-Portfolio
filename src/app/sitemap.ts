import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projectSlugs } from "@/features/work";
import { localeHome, localePath, routing, type Locale } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  // One entry per language, each pointing to its translation.
  const entries = (path: (locale: Locale) => string, priority: number): MetadataRoute.Sitemap => {
    const languages = Object.fromEntries(routing.locales.map((l) => [l, siteConfig.url + path(l)]));
    return routing.locales.map((l) => ({
      url: languages[l],
      changeFrequency: "monthly",
      priority,
      alternates: { languages },
    }));
  };

  return [
    ...entries(localeHome, 1),
    ...projectSlugs.flatMap((slug) => entries((l) => localePath(l, `/work/${slug}`), 0.8)),
  ];
}
