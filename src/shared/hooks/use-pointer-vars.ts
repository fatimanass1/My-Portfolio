"use client";

import { useEffect, type RefObject } from "react";

type Vars = Record<string, string | number>;

export type Pointer<T> = {
  x: number;
  y: number;
  px: number;
  py: number;
  el: T;
  /** The element's rect — cached; it is only re-measured after a scroll or resize. */
  rect: DOMRect;
  /** Increases whenever `rect` was re-measured, so callers can cache their own measurements the same way. */
  version: number;
};

/**
 * Tracks the pointer over an element and writes CSS variables on it,
 * at most once per animation frame. No React re-renders → buttery on weak devices.
 *
 * `compute` receives the pointer position relative to the element (0..1)
 * and returns the CSS variables to set. Layout is measured once and re-measured only after a
 * scroll or resize, never on every pointermove.
 */
export function usePointerVars<T extends HTMLElement>(
  ref: RefObject<T | null>,
  compute: (p: Pointer<T>) => Vars,
  onLeave?: (el: T) => Vars,
) {
  useEffect(() => {
    const el = ref.current;
    // Pointer-driven effects (tilt, glare, parallax) are for precise pointers on devices that can afford them.
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (document.documentElement.hasAttribute("data-lite")) return;

    let frame = 0;
    let last: PointerEvent | null = null;
    let rect: DOMRect | null = null;
    let version = 0;

    const apply = (vars: Vars) => {
      for (const k in vars) el.style.setProperty(k, String(vars[k]));
    };

    const flush = () => {
      frame = 0;
      if (!last) return;
      if (!rect) {
        rect = el.getBoundingClientRect();
        version++;
      }
      const px = last.clientX - rect.left;
      const py = last.clientY - rect.top;
      apply(compute({ x: px / rect.width, y: py / rect.height, px, py, el, rect, version }));
    };

    const move = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(flush);
    };
    const leave = () => {
      last = null;
      cancelAnimationFrame(frame);
      frame = 0;
      if (onLeave) apply(onLeave(el));
    };
    const stale = () => (rect = null);

    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", stale, { passive: true });
    window.addEventListener("resize", stale, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", stale);
      window.removeEventListener("resize", stale);
    };
  }, [ref, compute, onLeave]);
}
