"use client";

import { useCallback } from "react";
import { usePreferences } from "@/shared/stores/preferences-store";
import { playSound, type SoundName } from "./sound-engine";

/** Returns `play(name)` that respects the visitor's sound preference. */
export function useSound() {
  const enabled = usePreferences((s) => s.sound);
  return useCallback((name: SoundName) => enabled && playSound(name), [enabled]);
}

/** Non-hook version for event handlers outside React render. */
export function play(name: SoundName) {
  if (usePreferences.getState().sound) playSound(name);
}
