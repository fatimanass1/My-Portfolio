"use client";

import { useEffect, useState, type ReactNode } from "react";

const SPLASH_MS = 3200; // = 3600 + --intro-shift (tokens.css)

/** True after the first mount: later mounts are client-side navigations (e.g. the language switch), never a first visit. */
let mountedBefore = false;

/**
 * The splash is plain server-rendered HTML + CSS (shows instantly, zero JS).
 * This gate only removes it from the DOM when it's done and remembers
 * that the intro was seen, so it won't replay in this tab.
 */
export function SplashGate({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(mountedBefore);

  useEffect(() => {
    mountedBefore = true;
    if (done) return;
    const html = document.documentElement;
    const ms = html.dataset.intro === "skip" ? 0 : SPLASH_MS;
    const id = setTimeout(() => {
      setDone(true);
      html.dataset.intro = "skip";
      try {
        sessionStorage.setItem("fn-intro", "1");
      } catch {
        /* ignore */
      }
    }, ms);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return done ? null : children;
}
