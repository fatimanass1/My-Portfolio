import localFont from "next/font/local";

/**
 * Fonts are self-hosted from src/assets/fonts (all SIL Open Font License).
 * → no request to Google, no layout shift (Next.js generates size-matched fallbacks).
 *
 * Only the Latin UI fonts are preloaded. Arabic & decorative fonts are downloaded
 * by the browser only when a character from them is actually on screen
 * (thanks to `unicode-range`).
 */
// Next.js requires literal values here, so the unicode ranges are written out in each font.
const geist = localFont({
  src: "../assets/fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const geistMono = localFont({
  src: "../assets/fonts/geist-mono-latin.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const bricolage = localFont({
  src: "../assets/fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const alexandria = localFont({
  src: "../assets/fonts/alexandria-arabic.woff2",
  weight: "100 900",
  variable: "--font-alexandria",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC",
    },
  ],
});

const plexArabic = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex-sans-arabic-400.woff2", weight: "400" },
    { path: "../assets/fonts/ibm-plex-sans-arabic-500.woff2", weight: "500" },
    { path: "../assets/fonts/ibm-plex-sans-arabic-600.woff2", weight: "600" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC",
    },
  ],
});

const arefRuqaa = localFont({
  src: "../assets/fonts/aref-ruqaa-arabic-700.woff2",
  weight: "700",
  variable: "--font-ruqaa",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-088E, U+0890-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC",
    },
  ],
});

const caveat = localFont({
  src: "../assets/fonts/caveat-latin-600.woff2",
  weight: "600",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const fontVariables = [geist, geistMono, bricolage, alexandria, plexArabic, arefRuqaa, caveat]
  .map((f) => f.variable)
  .join(" ");
