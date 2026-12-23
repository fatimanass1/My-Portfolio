"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { siteConfig } from "@/config/site";

export type Theme = "dark" | "light";

type PreferencesState = {
  /** UI sounds are ON by default — visitors can mute them from the navbar. */
  sound: boolean;
  toggleSound: () => void;
};

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      sound: true,
      toggleSound: () => set((s) => ({ sound: !s.sound })),
    }),
    {
      name: "fn-prefs-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

/* ── Theme ──────────────────────────────────────────────────────
   The theme lives on <html data-theme>, set by an inline script before
   first paint (no flash). These helpers read/write it from the client. */
export const THEME_KEY = "fn-theme";

export function getTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** The whole theme swap: one attribute on <html>. No React state, no store update, nothing re-renders. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  syncThemeColor(theme);
}

/** Phones tint the browser toolbar with this meta tag: keep it equal to the page background. */
export function syncThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", siteConfig.themeColors[theme]));
}

/** Saves the choice (kept outside the view-transition callback so the swap itself stays minimal). */
export function persistTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* private mode — ignore */
  }
}
