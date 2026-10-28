const LOOK_MS = 4000; // long enough to read the "click my name ×5" label
let timer: number | undefined;

/**
 * Scrolls to the top and makes the hero name do a short "look here" pulse (see hero.module.css, `[data-look]`).
 * Used by the secret-room hints (footer line and the scroll hint card), which live in different features.
 */
export function lookAtName() {
  const top = document.getElementById("top");
  if (!top) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fired = false;
  const pulse = () => {
    if (fired) return;
    fired = true;
    const name = document.querySelector<HTMLElement>("[data-name]");
    if (!name) return;
    window.clearTimeout(timer);
    name.dataset.look = "";
    timer = window.setTimeout(() => delete name.dataset.look, LOOK_MS);
  };

  top.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (reduce || window.scrollY < 8) return pulse();
  window.addEventListener("scrollend", pulse, { once: true });
  window.setTimeout(pulse, 2500); // browsers without `scrollend`
}

/** Stops a pending pulse timer (e.g. when the component that started it unmounts). */
export const cancelLookAtName = () => window.clearTimeout(timer);
