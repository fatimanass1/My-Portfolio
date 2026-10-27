/**
 * Circle-reveal page transition (View Transitions API), used for the
 * theme and language switches. Falls back to an instant change.
 *
 * While a view transition's update callback is pending the browser does NOT render, and that also
 * stops requestAnimationFrame — so anything awaited inside the callback must never depend on rAF
 * (it would hang until the browser aborts the transition after ~4s).
 */
type Point = { x: number; y: number };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `fn` when the browser is idle (Safari has no requestIdleCallback). */
const whenIdle = (fn: () => void) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  return w.requestIdleCallback ? w.requestIdleCallback(fn, { timeout: 400 }) : window.setTimeout(fn, 120);
};

export function circleTransition(
  origin: Point | null,
  update: () => void | Promise<void>,
  /** Theme switch: stop element colour transitions while the reveal runs. Not needed when the page re-mounts. */
  freezeTransitions = false,
) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => { ready: Promise<void>; finished: Promise<void> };
  };

  // Weak devices (<html data-lite>) and reduced-motion users get an instant swap: no snapshot, no reveal.
  if (!doc.startViewTransition || prefersReducedMotion() || document.documentElement.hasAttribute("data-lite")) {
    void update();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const root = document.documentElement;
  const done = () => whenIdle(() => delete root.dataset.vt);

  try {
    const transition = doc.startViewTransition(async () => {
      // Set in the SAME style recalculation as the theme / locale swap: while the reveal runs, colour
      // transitions must not start (see globals.css). One full-page recalc instead of two.
      if (freezeTransitions) root.dataset.vt = "";
      await update();
      if (freezeTransitions) root.dataset.vt = ""; // React clears unknown <html> attributes when the locale layout re-mounts
    });
    transition.finished.then(done, done);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 600,
            easing: "cubic-bezier(.76,0,.24,1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  } catch {
    done();
    void update();
  }
}

/**
 * Resolves when `el` has `attr === value` (or after `timeout` ms).
 * Uses a MutationObserver + timer — both keep working while rendering is paused.
 */
export function waitForAttribute(el: Element, attr: string, value: string, timeout = 600) {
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
