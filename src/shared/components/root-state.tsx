"use client";

import { useLayoutEffect } from "react";
import { getTheme, syncThemeColor } from "@/shared/stores/preferences-store";

/**
 * Switching language re-mounts the root layout, and React then clears every attribute it doesn't own on <html>
 * (data-theme, data-intro, …) — which silently reset the theme and replayed the intro.
 * This puts them back during the same commit, before anything is painted.
 */
export function RootState() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if ((window as Window & { __lite?: number }).__lite) root.dataset.lite = "";
    try {
      const theme = localStorage.getItem("fn-theme");
      if (theme === "light" || theme === "dark") root.dataset.theme = theme;
      if (sessionStorage.getItem("fn-intro")) root.dataset.intro = "skip";
      if (sessionStorage.getItem("fn-switched")) root.dataset.switched = "";
    } catch {
      /* storage blocked — nothing to restore */
    }
    syncThemeColor(getTheme());
  }, []);

  return null;
}
