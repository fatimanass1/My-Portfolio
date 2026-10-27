import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localeHome, routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${siteConfig.url}${localeHome(locale)}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, `${siteConfig.url}${localeHome(l)}`])) },
  }));
}
