import type { Locale } from "./routing";

/**
 * Each feature owns its own translations in `src/features/<feature>/i18n/<locale>.json`.
 * This registry maps a feature folder to the namespace used with `useTranslations("<namespace>")`.
 *
 * To add a feature: create its i18n folder and add one line here.
 */
const loaders = {
  common: (l: Locale) => import(`@/shared/i18n/${l}.json`),
  splash: (l: Locale) => import(`@/features/splash/i18n/${l}.json`),
  navigation: (l: Locale) => import(`@/features/navigation/i18n/${l}.json`),
  hero: (l: Locale) => import(`@/features/hero/i18n/${l}.json`),
  about: (l: Locale) => import(`@/features/about/i18n/${l}.json`),
  services: (l: Locale) => import(`@/features/services/i18n/${l}.json`),
  highlights: (l: Locale) => import(`@/features/highlights/i18n/${l}.json`),
  work: (l: Locale) => import(`@/features/work/i18n/${l}.json`),
  philosophy: (l: Locale) => import(`@/features/philosophy/i18n/${l}.json`),
  journey: (l: Locale) => import(`@/features/journey/i18n/${l}.json`),
  stack: (l: Locale) => import(`@/features/stack/i18n/${l}.json`),
  guestbook: (l: Locale) => import(`@/features/guestbook/i18n/${l}.json`),
  contact: (l: Locale) => import(`@/features/contact/i18n/${l}.json`),
  quickContact: (l: Locale) => import(`@/features/quick-contact/i18n/${l}.json`),
  cvViewer: (l: Locale) => import(`@/features/cv-viewer/i18n/${l}.json`),
  secretRoom: (l: Locale) => import(`@/features/secret-room/i18n/${l}.json`),
} as const;

export type Namespace = keyof typeof loaders;

export async function loadMessages(locale: Locale) {
  const entries = await Promise.all(
    (Object.keys(loaders) as Namespace[]).map(async (ns) => {
      const mod = await loaders[ns](locale);
      return [ns, mod.default] as const;
    }),
  );
  return Object.fromEntries(entries) as Messages;
}

/**
 * Namespaces needed by Client Components. Only these are serialized to the browser,
 * keeping the client payload small (Server Components translate on the server).
 */
export const clientNamespaces = [
  "common",
  "contact",
  "work",
  "guestbook",
  "quickContact",
  "cvViewer",
  "secretRoom",
] as const satisfies readonly Namespace[];

// Messages type is inferred from the English files (the source of truth).
export type Messages = {
  common: typeof import("@/shared/i18n/en.json");
  splash: typeof import("@/features/splash/i18n/en.json");
  navigation: typeof import("@/features/navigation/i18n/en.json");
  hero: typeof import("@/features/hero/i18n/en.json");
  about: typeof import("@/features/about/i18n/en.json");
  services: typeof import("@/features/services/i18n/en.json");
  highlights: typeof import("@/features/highlights/i18n/en.json");
  work: typeof import("@/features/work/i18n/en.json");
  philosophy: typeof import("@/features/philosophy/i18n/en.json");
  journey: typeof import("@/features/journey/i18n/en.json");
  stack: typeof import("@/features/stack/i18n/en.json");
  guestbook: typeof import("@/features/guestbook/i18n/en.json");
  contact: typeof import("@/features/contact/i18n/en.json");
  quickContact: typeof import("@/features/quick-contact/i18n/en.json");
  cvViewer: typeof import("@/features/cv-viewer/i18n/en.json");
  secretRoom: typeof import("@/features/secret-room/i18n/en.json");
};
