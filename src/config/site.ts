/**
 * Single source of truth for personal info & links.
 * Change a value here and it updates everywhere on the site.
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatimanasser.netlify.app",
  email: "fanasser36550@gmail.com",
  whatsappUsername: "fatimanass1",
  cvPath: "/cv/Fatima-Nasser-CV.pdf",
  secretCode: "FN-STAR",
  socials: {
    github: { handle: "fatimanass1", url: "https://github.com/fatimanass1" },
    linkedin: { handle: "in/fatimanasser1", url: "https://www.linkedin.com/in/fatimanasser1/" },
  },
  /** Brand accent (lime). The light theme uses a darker "ink" version for contrast. */
  accent: "#BEE27C",
} as const;

export const siteHost = new URL(siteConfig.url).host;
