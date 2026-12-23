import { defineRouting } from "next-intl/routing";

/**
 * Locale routing: English is the default and lives at "/" (no prefix); Arabic lives under "/ar".
 * "/en" redirects to "/" (see src/proxy.ts). The browser language is NOT used: the site always opens in English.
 */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // Ignore the browser's Accept-Language and the saved locale cookie: the site opens in English by default.
  localeDetection: false,
});

/** The public URL path of a locale's home page: "/" for English, "/ar" for Arabic. */
export const localeHome = (locale: Locale) => (locale === routing.defaultLocale ? "/" : `/${locale}`);

/** The public URL path of any page: localePath("ar", "/work/loom") → "/ar/work/loom". */
export const localePath = (locale: Locale, path: `/${string}`) =>
  locale === routing.defaultLocale ? path : `/${locale}${path}`;

export type Locale = (typeof routing.locales)[number];

export const rtlLocales: readonly Locale[] = ["ar"];

export const isRtl = (locale: Locale) => rtlLocales.includes(locale);
