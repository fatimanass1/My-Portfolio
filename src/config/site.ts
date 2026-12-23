/**
 * Single source of truth for personal info & links.
 * Change a value here and it updates everywhere on the site.
 */
/**
 * NEXT_PUBLIC_SITE_URL is the single source of truth for the site's public URL (canonical links, sitemap, robots,
 * Umami's data-domains, the share badge). The fallback is the production domain on Vercel.
 */
const PRODUCTION_URL = "https://fatima-nasser.vercel.app";
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
// A localhost value (copied from .env.local into the host's env vars) must never leak into a production build.
const isLocalUrl = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/i.test(envUrl);
const siteUrl = (!envUrl || (isLocalUrl && process.env.NODE_ENV === "production") ? PRODUCTION_URL : envUrl).replace(
  /\/+$/,
  "",
);

export const siteConfig = {
  url: siteUrl,
  email: "fanasser36550@gmail.com",
  whatsappUsername: "fatimanass1",
  /** Phone number in international format (no "+", no spaces): 07741790396 → 964 7741790396. Used by wa.me links. */
  whatsappNumber: "9647741790396",
  cvPath: "/cv/Fatima-Nasser-CV.pdf",
  secretCode: "FN-STAR",
  socials: {
    github: { handle: "fatimanass1", url: "https://github.com/fatimanass1" },
    linkedin: { handle: "in/fatimanasser1", url: "https://www.linkedin.com/in/fatimanasser1/" },
  },
  /** Facts for search engines (JSON-LD, see shared/components/structured-data.tsx). */
  profile: {
    names: { en: "Fatima Nasser", ar: "فاطمة ناصر" },
    employer: "Simple Applicable Solutions",
    university: "University of Technology, Iraq",
    city: "Baghdad",
    country: "IQ",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Web accessibility", "Arabic RTL interfaces"],
  },
  /** Browser toolbar colour on phones, per site theme (= --bg in tokens.css). */
  themeColors: { dark: "#0B0D0C", light: "#E8E2D5" },
  /** Brand accent (lime). The light theme uses a darker "ink" version for contrast. */
  accent: "#BEE27C",
} as const;

/** Opens a WhatsApp chat with Fatima, optionally with the message already typed. */
export const whatsappUrl = (text?: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const siteHost = new URL(siteConfig.url).host;
