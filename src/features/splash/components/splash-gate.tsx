"use client";

import { useEffect, useState, type ReactNode } from "react";

const SPLASH_MS = 3600;

/**
 * The splash is plain server-rendered HTML + CSS (shows instantly, zero JS).
 * This gate only removes it from the DOM when it's done and remembers
 * that the intro was seen, so it won't replay in this tab.
 */
export function SplashGate({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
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
  }, []);

  return done ? null : children;
}
