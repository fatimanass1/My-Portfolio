import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { isPreviewDeployment } from "@/config/deployment";

export default function robots(): MetadataRoute.Robots {
  // Vercel preview URLs are private work-in-progress copies: keep them out of search engines.
  if (isPreviewDeployment) return { rules: [{ userAgent: "*", disallow: "/" }] };

  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
