import Script from "next/script";
import { isPreviewDeployment } from "@/config/deployment";
import { analytics } from "@/lib/analytics/config";

/**
 * Umami Cloud tracker (cookie-less, anonymous → no consent banner needed).
 * `lazyOnload` = it loads after everything else, so it never touches LCP / TBT.
 * Page views for client navigations (language switch, `?case=`) come from Umami patching history.pushState/replaceState.
 */
export function UmamiScript() {
  // Vercel previews never load the tracker (besides `data-domains`, which already ignores other hosts).
  if (!analytics.enabled || isPreviewDeployment) return null;

  return (
    <Script
      src={analytics.scriptUrl}
      data-website-id={analytics.websiteId}
      data-domains={analytics.domains}
      data-do-not-track="true"
      data-exclude-search="false"
      strategy="lazyOnload"
    />
  );
}
