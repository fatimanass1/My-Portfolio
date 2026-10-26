"use client";

import { create } from "zustand";
import { track } from "@/lib/analytics/track";

export type Point = [x: number, y: number];

/**
 * Global UI state shared between features (overlays & menus).
 * Features never import each other — they talk through this store.
 */
type UiState = {
  menuOpen: boolean;
  fabOpen: boolean;
  cvOpen: boolean;
  /** slug of the open case study, or null */
  caseSlug: string | null;
  /** secret room (easter egg). `flightFrom` = screen points the stars fly from. */
  secretRoom: { open: boolean; flightFrom: Point[] | null };

  setMenu: (open: boolean) => void;
  setFab: (open: boolean) => void;
  openCv: () => void;
  closeCv: () => void;
  openCase: (slug: string) => void;
  closeCase: () => void;
  openSecretRoom: (flightFrom?: Point[]) => void;
  closeSecretRoom: () => void;
};

export const useUi = create<UiState>()((set) => ({
  menuOpen: false,
  fabOpen: false,
  cvOpen: false,
  caseSlug: null,
  secretRoom: { open: false, flightFrom: null },

  setMenu: (menuOpen) => set({ menuOpen, fabOpen: false }),
  setFab: (fabOpen) => set({ fabOpen }),
  openCv: () => {
    track("cv_open");
    set({ cvOpen: true, menuOpen: false, fabOpen: false });
  },
  closeCv: () => set({ cvOpen: false }),
  openCase: (caseSlug) => set({ caseSlug, menuOpen: false }),
  closeCase: () => set({ caseSlug: null }),
  openSecretRoom: (flightFrom) => set({ secretRoom: { open: true, flightFrom: flightFrom ?? null } }),
  closeSecretRoom: () => set({ secretRoom: { open: false, flightFrom: null } }),
}));
