/**
 * Circle-reveal page transition (View Transitions API), used for the
 * theme and language switches. Falls back to an instant change.
 */
type Point = { x: number; y: number };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function circleTransition(origin: Point | null, update: () => void | Promise<void>) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void | Promise<void>) => { ready: Promise<void>; finished: Promise<void> };
  };

  if (!doc.startViewTransition || prefersReducedMotion()) {
    void update();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const root = document.documentElement;
  root.dataset.vt = "";
  const done = () => delete root.dataset.vt;

  try {
    const transition = doc.startViewTransition(update);
    transition.finished.then(done, done);
    transition.ready
      .then(() => {
        document.documentElement.animate(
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

/** Resolves when `check()` becomes true (or after `timeout` ms). */
export function waitFor(check: () => boolean, timeout = 1500) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const tick = () => {
      if (check() || performance.now() - start > timeout) resolve();
      else requestAnimationFrame(tick);
    };
    tick();
  });
}
