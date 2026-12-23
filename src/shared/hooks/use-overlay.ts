"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Open overlays, oldest first. Only the top one reacts to the keyboard (e.g. the CV opened from the secret room). */
const layers: HTMLElement[] = [];

/**
 * Makes a full-screen dialog behave like one while `active` is true:
 * - locks page scroll and closes on Escape
 * - moves focus into the dialog, keeps Tab inside it, and gives focus back to the opener when it closes
 *
 * `ref` is the dialog element; it needs `tabIndex={-1}` so it can receive the initial focus.
 */
export function useOverlay(active: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>) {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    const layer = ref.current;
    if (!active || !layer) return;

    const opener = document.activeElement;
    const { style } = document.documentElement;
    const prevOverflow = style.overflow;
    style.overflow = "hidden";
    layers.push(layer);
    layer.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (layers.at(-1) !== layer) return;
      if (e.key === "Escape") {
        // Closing can mount/unmount layers synchronously: don't let the layer below see the same key press.
        e.stopImmediatePropagation();
        close();
        return;
      }
      if (e.key !== "Tab") return;

      const items = [...layer.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0);
      const first = items[0];
      const last = items.at(-1);
      const current = document.activeElement;
      const outside = !layer.contains(current) || current === layer;
      if (e.shiftKey ? outside || current === first : !layer.contains(current) || current === last) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      layers.splice(layers.indexOf(layer), 1);
      style.overflow = prevOverflow;
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [active, ref]);
}
