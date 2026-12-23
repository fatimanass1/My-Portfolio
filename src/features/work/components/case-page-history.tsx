"use client";

import { useEffect } from "react";

/**
 * Tidies up the browser history when a project page was reached by reloading a case study that was open over the home
 * page (see use-case-url.ts). Renders nothing.
 */
export function CasePageHistory() {
  useEffect(() => {
    // The overlay's entry asked the browser not to restore the home page's scroll position here. Back to normal now.
    const restore = () => (window.history.scrollRestoration = "auto");
    if (document.readyState === "complete") restore();
    else window.addEventListener("load", restore, { once: true });

    // "Back" to a home entry made by a plain "#work" link: it has no router state, so the router ignores it and would
    // leave this page on screen under the home page's URL.
    const { pathname } = window.location;
    const onPopState = () => {
      if (!window.history.state && window.location.pathname !== pathname) window.location.reload();
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("load", restore);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return null;
}
