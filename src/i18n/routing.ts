import { defineRouting } from "next-intl/routing";

/**
 * Locale routing: every page lives under /en or /ar.
 * Visiting "/" redirects to the visitor's preferred language (see src/proxy.ts).
 */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const rtlLocales: readonly Locale[] = ["ar"];

export const isRtl = (locale: Locale) => rtlLocales.includes(locale);
