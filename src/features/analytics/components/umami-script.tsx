import Script from "next/script";
import { isPreviewDeployment } from "@/config/deployment";
import { analytics } from "@/lib/analytics/config";

/**
 * Owner opt-out: opening the site once with `?notrack` sets Umami's own `umami.disabled` flag in that browser, so its
 * visits and events are never counted (`?notrack=off` turns counting back on). The flag lives in localStorage, so it
 * is per browser — do it once on each of your devices. The query is removed from the address bar afterwards.
 */
const OPT_OUT = `try{var u=new URL(location.href),v=u.searchParams.get("notrack");if(v!==null){if(v==="off"||v==="0")localStorage.removeItem("umami.disabled");else localStorage.setItem("umami.disabled","1");u.searchParams.delete("notrack");history.replaceState(null,"",u.pathname+u.search+u.hash)}}catch(e){}`;

/**
 * Umami Cloud tracker (cookie-less, anonymous → no consent banner needed).
 * `lazyOnload` = it loads after everything else, so it never touches LCP / TBT.
 * Page views for client navigations (language switch, project pages) come from Umami patching history.pushState/replaceState.
 */
export function UmamiScript() {
  // Vercel previews never load the tracker (besides `data-domains`, which already ignores other hosts).
  if (!analytics.enabled || isPreviewDeployment) return null;

  return (
    <>
      <Script id="umami-opt-out" strategy="afterInteractive">
        {OPT_OUT}
      </Script>
      <Script
        src={analytics.scriptUrl}
        data-website-id={analytics.websiteId}
        data-domains={analytics.domains}
        data-do-not-track="true"
        data-exclude-search="false"
        strategy="lazyOnload"
      />
    </>
  );
}
