"use client";

import { useEffect } from "react";

/** Section to land on after a link to another page ("/#contact" from a project page). Survives the page change. */
let pending: string | null = null;
/** False once any page has mounted: later mounts are client-side navigations. */
let firstLoad = true;

const SETTLE_MS = 1500;
const STABLE_FRAMES = 12;
/** A smooth scroll that hasn't ended by now isn't coming (e.g. the visitor was already at that section). */
const PENDING_MS = 3000;
/** The visitor takes over: never move the page against them. */
const USER_INPUT = ["wheel", "touchstart", "pointerdown", "keydown"];

/** Keeps the section at the top of the screen until the layout stops moving, or the visitor takes over. */
function settle(id: string) {
  const el = document.getElementById(id);
  if (!el) return () => {};

  const until = performance.now() + SETTLE_MS;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  let stable = 0;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    USER_INPUT.forEach((type) => window.removeEventListener(type, stop));
  };
  const tick = () => {
    if (Math.abs(el.getBoundingClientRect().top - margin) > 2) {
      el.scrollIntoView({ behavior: "instant", block: "start" });
      stable = 0;
    } else stable++;
    if (stable < STABLE_FRAMES && performance.now() < until) frame = requestAnimationFrame(tick);
    else stop();
  };
  USER_INPUT.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  frame = requestAnimationFrame(tick);
  return stop;
}

/**
 * Section links ("#contact") really arrive at their section. The sections in between are rendered lazily
 * (`content-visibility`), so their height changes while the browser scrolls past them and it stops short.
 * Back / forward and reload are left alone: there the browser restores the visitor's own position.
 */
export function useSectionLanding() {
  useEffect(() => {
    let stop = () => {};
    let expiry = 0;
    const forget = () => {
      window.clearTimeout(expiry);
      pending = null;
    };

    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const landing = pending ?? (firstLoad && navigation?.type === "navigate" ? window.location.hash.slice(1) : null);
    pending = null;
    firstLoad = false;
    if (landing) stop = settle(landing);

    const onScrollEnd = () => {
      if (!pending) return;
      stop();
      stop = settle(pending);
      forget();
    };
    const onClick = (e: MouseEvent) => {
      forget();
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#"]');
      // "#top" has its own handler (BackToTopLink) and "#main" only moves the keyboard focus.
      if (!link || link.origin !== window.location.origin || ["", "#top", "#main"].includes(link.hash)) return;
      pending = link.hash.slice(1);
      // A link to another page keeps it until that page mounts, however slow the connection is.
      if (link.pathname === window.location.pathname) expiry = window.setTimeout(forget, PENDING_MS);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("scrollend", onScrollEnd);
    USER_INPUT.forEach((type) => window.addEventListener(type, forget, { passive: true }));
    return () => {
      stop();
      window.clearTimeout(expiry); // `pending` stays: the next page needs it
      USER_INPUT.forEach((type) => window.removeEventListener(type, forget));
      document.removeEventListener("click", onClick);
      document.removeEventListener("scrollend", onScrollEnd);
    };
  }, []);
}
