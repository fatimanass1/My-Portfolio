"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * This year. The page is static, so its HTML keeps the year of the last deploy (`initial`): the browser corrects it.
 */
export function CurrentYear({ initial }: { initial: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => initial,
  );
}
