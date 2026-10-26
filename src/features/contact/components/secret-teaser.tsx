"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { getExplorerTotal } from "@/shared/utils/explorer-total";
import s from "./contact.module.css";

const LOOK_MS = 2400;

/**
 * Footer hint for the secret room. Shows the static `eggHint` until the live explorer count is known
 * (count 0, loading and errors all keep the fallback — same element, no layout jump).
 * The count is fetched once, only when the footer gets close to the viewport.
 */
export function SecretTeaser() {
  const t = useTranslations("contact");
  const ref = useRef<HTMLSpanElement>(null);
  const lookTimer = useRef<number | undefined>(undefined);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        getExplorerTotal()
          .then((total) => !cancelled && Number.isFinite(total) && setCount(Math.max(0, Math.floor(total))))
          .catch(() => {}); // keep the fallback text
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      window.clearTimeout(lookTimer.current);
    };
  }, []);

  /** Scrolls to the name, then makes it do a short "look here" pulse (see hero.module.css, `[data-look]`). */
  const lookHere = () => {
    const top = document.getElementById("top");
    if (!top) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fired = false;
    const pulse = () => {
      if (fired) return;
      fired = true;
      const name = document.querySelector<HTMLElement>("[data-name]");
      if (!name) return;
      window.clearTimeout(lookTimer.current);
      name.dataset.look = "";
      lookTimer.current = window.setTimeout(() => delete name.dataset.look, LOOK_MS);
    };

    top.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (reduce || window.scrollY < 8) return pulse();
    window.addEventListener("scrollend", pulse, { once: true });
    window.setTimeout(pulse, 2500); // browsers without `scrollend`
  };

  return (
    <span ref={ref} className="mono text-xs leading-relaxed text-muted2 opacity-80" aria-live="polite">
      {count > 0
        ? t.rich("teaser", {
            count,
            b: (chunks) => <b className={s.num}>{chunks}</b>,
            link: (chunks) => (
              <button type="button" className={s.teaserLink} onClick={lookHere}>
                {chunks}
              </button>
            ),
          })
        : t("eggHint")}
    </span>
  );
}
