import { defineRouting } from "next-intl/routing";

/**
 * Locale routing: every page lives under /en or /ar.
 * Visiting "/" always redirects to English (see src/proxy.ts) — the browser language is NOT used.
 */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
  // Ignore the browser's Accept-Language and the saved locale cookie: the site opens in English by default.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const rtlLocales: readonly Locale[] = ["ar"];

export const isRtl = (locale: Locale) => rtlLocales.includes(locale);
