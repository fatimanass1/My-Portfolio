/**
 * One helper for the theme and language switches (View Transitions API). The pattern, as in the ERP:
 *  - the click only sets a flag on <html>, then calls `startViewTransition`;
 *  - the animations are declared in CSS (globals.css), so they exist the instant the transition starts —
 *    nothing is attached from JS after `transition.ready`;
 *  - the callback does the minimum: theme = flip `data-theme`; language = the (prefetched) navigation.
 *
 * While a view transition's update callback is pending the browser does NOT render, and that also stops
 * requestAnimationFrame — so anything awaited inside the callback must never depend on rAF
 * (use `waitForAttribute`, which is MutationObserver + timer).
 *
 * Instant swap (no animation) for reduced-motion users and browsers without the API. Weak devices (<html data-lite>)
 * still get the transition: it costs one style recalculation, and a 4-thread laptop must not lose the effect.
 */
export type SwitchKind = "theme" | "lang";

const FLAG = { theme: "themeSwitching", lang: "langSwitching" } as const;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `fn` when the browser is idle (Safari has no requestIdleCallback). */
const whenIdle = (fn: () => void) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  return w.requestIdleCallback ? w.requestIdleCallback(fn, { timeout: 400 }) : window.setTimeout(fn, 120);
};

export function runViewTransition(kind: SwitchKind, update: () => void | Promise<void>) {
  const root = document.documentElement;

  if (!document.startViewTransition || prefersReducedMotion()) {
    void update();
    return;
  }

  const flag = FLAG[kind];
  // The flag is written INSIDE the transition callback, in the same style recalculation as the theme / locale
  // swap itself: writing it earlier would cost a second full-page recalc (the flag selector matches `*`).
  const prepare = () => {
    root.dataset[flag] = "";
  };

  const clear = () => whenIdle(() => delete root.dataset[flag]);
  try {
    const transition = document.startViewTransition(async () => {
      prepare();
      await update();
      // React clears unknown <html> attributes when the locale layout re-mounts: put the flag back so the
      // CSS animation still applies to the new snapshot.
      if (!(flag in root.dataset)) root.dataset[flag] = "";
    });
    transition.finished.then(clear, clear);
  } catch {
    clear();
    void update();
  }
}

/**
 * Resolves when `el` has `attr === value` (or after `timeout` ms).
 * Uses a MutationObserver + timer — both keep working while rendering is paused.
 */
export function waitForAttribute(el: Element, attr: string, value: string, timeout = 400) {
  return new Promise<void>((resolve) => {
    if (el.getAttribute(attr) === value) return resolve();
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      resolve();
    };
    const observer = new MutationObserver(() => el.getAttribute(attr) === value && stop());
    observer.observe(el, { attributes: true, attributeFilter: [attr] });
    const timer = window.setTimeout(stop, timeout);
  });
}
