"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef } from "react";
import { trackPageView } from "@/lib/analytics/track";
import { useUi } from "@/shared/stores/ui-store";
import { casePath, isProjectSlug, type ProjectSlug } from "../data/slugs";

/** Marks a history entry as "home page with a case study open over it" (not the project's own page). */
const OVERLAY = "fnCaseOverlay";

/** The case study that belongs to the current history entry, or null. */
function readEntry(): ProjectSlug | null {
  const slug = window.location.pathname.match(/\/work\/([^/]+)$/)?.[1];
  const state = window.history.state as Record<string, unknown> | null;
  // An entry of the router without our mark is the real page: the router renders that one itself.
  return isProjectSlug(slug) && (!state || state[OVERLAY]) ? slug : null;
}

/**
 * Changes the address bar without telling the Next.js router (it wraps `history.pushState / replaceState`): for the
 * router the visitor is still on the home page.
 * After a plain "#work" link the current entry has no state at all. It must stay that way: the router reloads the
 * whole page when it meets a state it didn't write.
 */
function setEntry(mode: "push" | "replace", url: string, overlay: boolean) {
  const current = window.history.state as Record<string, unknown> | null;
  const state = current && { ...current, [OVERLAY]: overlay || undefined };
  History.prototype[mode === "push" ? "pushState" : "replaceState"].call(window.history, state, "", url);
}

/**
 * Gives a case study opened on the home page the URL of the project's own page (`/work/loom`):
 * - copying or reloading it leads to the real page
 * - the phone's back button closes the case study instead of leaving the site
 */
export function useCaseUrl() {
  const caseSlug = useUi((s) => s.caseSlug);
  const locale = useLocale();
  const pushed = useRef(false);

  // URL → store (back / forward buttons)
  useEffect(() => {
    const { openCase, closeCase } = useUi.getState();
    const sync = () => {
      const slug = readEntry();
      pushed.current = slug !== null;
      if (slug) openCase(slug);
      else closeCase();
    };
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      closeCase(); // leaving the home page: it must not come back with a case study open
    };
  }, []);

  // store → URL
  useEffect(() => {
    if (caseSlug === readEntry()) return;
    if (isProjectSlug(caseSlug)) {
      const { pathname, search, hash } = window.location;
      const url = casePath(locale, caseSlug);
      // Drop a "#work"-style hash from the entry we leave behind: closing the case study goes back to it, and with the
      // hash the page would jump to that section instead of staying on the card the visitor opened.
      if (!pushed.current && hash) setEntry("replace", pathname + search, false);
      setEntry(pushed.current ? "replace" : "push", url, true);
      pushed.current = true;
      // Applies to this entry only: after a reload the project's page starts at its top, not at the home page's position.
      window.history.scrollRestoration = "manual";
      trackPageView(url);
    } else if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
  }, [caseSlug, locale]);
}
