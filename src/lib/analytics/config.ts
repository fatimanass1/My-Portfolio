import { siteHost } from "@/config/site";

const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim() ?? "";

/**
 * Umami analytics settings — the one place that reads the env var.
 * Analytics only exists in a production build with a Website ID; in dev (or without an ID) nothing loads.
 */
export const analytics = {
  enabled: process.env.NODE_ENV === "production" && websiteId !== "",
  websiteId,
  scriptUrl: "https://cloud.umami.is/script.js",
  /** Only the real site reports; local and preview hosts are ignored by the tracker. */
  domains: siteHost,
} as const;
