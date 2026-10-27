/**
 * One helper for the theme and language switches (View Transitions API). The pattern, as in the ERP:
 *  - the click only sets a flag on <html>, then calls `startViewTransition`;
 *  - language: the fade is declared in CSS (globals.css); theme: the circle reveal is attached once the
 *    transition is ready (as it always was);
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
    if (kind === "theme") {
      // Theme: the new colours are revealed by a circle that grows from the centre of the page to the farthest corner.
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      // A wavy circle: a polygon whose radius ripples around the edge; the ripple turns as it grows.
      const lobes = 4;
      const amp = 16;
      const points = 360;
      const frames = 8;
      const blob = (r: number, phase: number) => {
        const pts: string[] = [];
        for (let i = 0; i < points; i++) {
          const a = (i / points) * Math.PI * 2;
          const rr = r + amp * Math.sin(lobes * a + phase);
          pts.push(`${(x + rr * Math.cos(a)).toFixed(1)}px ${(y + rr * Math.sin(a)).toFixed(1)}px`);
        }
        return `polygon(${pts.join(",")})`;
      };
      const maxR = radius + amp * 2;
      const clipPath = Array.from({ length: frames + 1 }, (_, f) => {
        const t = f / frames;
        return blob(amp * 2 + (maxR - amp * 2) * t, t * Math.PI * 2);
      });
      transition.ready
        .then(() => {
          root.animate(
            { clipPath },
            { duration: 700, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {});
    }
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
