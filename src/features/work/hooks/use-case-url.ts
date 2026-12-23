"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/shared/stores/ui-store";
import { getProject } from "../data/projects";

const PARAM = "case";

const readParam = () => new URLSearchParams(window.location.search).get(PARAM);

/**
 * Changes the address bar without telling the Next.js router (it wraps `history.pushState / replaceState`).
 * After a plain "#work" link the current entry has no router state; the wrapper would save it as an entry the router
 * doesn't recognise, and going back to such an entry reloads the whole page.
 */
const setUrl = (mode: "push" | "replace", url: string) =>
  History.prototype[mode === "push" ? "pushState" : "replaceState"].call(window.history, window.history.state, "", url);

function writeParam(slug: string | null, mode: "push" | "replace") {
  const { pathname, search, hash } = window.location;
  const params = new URLSearchParams(search);
  if (slug) params.set(PARAM, slug);
  else params.delete(PARAM);
  const query = params.toString();

  // Drop a "#work"-style hash from the entry we leave behind: closing the case study goes back to it, and with the
  // hash the page would jump to that section instead of staying on the card the visitor opened.
  if (mode === "push" && hash) setUrl("replace", pathname + search);
  setUrl(mode, pathname + (query && `?${query}`));
}

/**
 * Keeps the open case study in the URL (`?case=loom`):
 * - links to a case study are shareable
 * - the phone's back button closes the case study instead of leaving the site
 */
export function useCaseUrl() {
  const caseSlug = useUi((s) => s.caseSlug);
  const pushed = useRef(false);

  // URL → store (first load + back/forward buttons)
  useEffect(() => {
    const sync = () => {
      const slug = readParam();
      const { openCase, closeCase } = useUi.getState();
      if (slug && getProject(slug)) openCase(slug);
      else closeCase();
      if (!slug) pushed.current = false;
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  // store → URL
  useEffect(() => {
    const current = readParam();
    if (caseSlug === current) return;
    if (caseSlug) {
      writeParam(caseSlug, pushed.current ? "replace" : "push");
      pushed.current = true;
    } else if (pushed.current) {
      pushed.current = false;
      window.history.back();
    } else {
      writeParam(null, "replace");
    }
  }, [caseSlug]);
}
