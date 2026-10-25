"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/shared/stores/ui-store";
import { getProject } from "../data/projects";

const PARAM = "case";

const readParam = () => new URLSearchParams(window.location.search).get(PARAM);

function writeParam(slug: string | null, mode: "push" | "replace") {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set(PARAM, slug);
  else url.searchParams.delete(PARAM);
  window.history[mode === "push" ? "pushState" : "replaceState"](null, "", url);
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
