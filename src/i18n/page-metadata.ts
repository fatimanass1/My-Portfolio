import type { Metadata } from "next";
import { localePath, routing, type Locale } from "./routing";

type PageInfo = {
  locale: Locale;
  /** The path without a locale: "/" or "/work/loom" */
  path: `/${string}`;
  title: string;
  description: string;
  siteName: string;
  image: { url: string; width: number; height: number };
  type?: "website" | "article";
};

/** Everything search engines and link previews need for one page, in both languages. */
export function pageMetadata({ locale, path, title, description, siteName, image, type = "website" }: PageInfo) {
  const url = (l: Locale) => (path === "/" && l !== routing.defaultLocale ? `/${l}` : localePath(l, path));
  // The picture shown when the link is shared (WhatsApp, LinkedIn, X…).
  const images = [{ ...image, alt: title }];

  return {
    title,
    description,
    alternates: {
      canonical: url(locale),
      languages: { en: url("en"), ar: url("ar"), "x-default": url("en") },
    },
    openGraph: {
      type,
      url: url(locale),
      title,
      description,
      siteName,
      locale: locale === "ar" ? "ar_IQ" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  } satisfies Metadata;
}
