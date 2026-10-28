"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { getExplorerTotal } from "@/shared/utils/explorer-total";
import { cancelLookAtName, lookAtName } from "@/shared/utils/look-at-name";
import s from "./contact.module.css";

/**
 * Footer hint for the secret room. Shows the static `eggHint` until the live explorer count is known
 * (count 0, loading and errors all keep the fallback — same element, no layout jump).
 * The count is fetched once, only when the footer gets close to the viewport.
 */
export function SecretTeaser() {
  const t = useTranslations("contact");
  const ref = useRef<HTMLSpanElement>(null);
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
      cancelLookAtName();
    };
  }, []);

  // The words that are clickable ("clicking my name") look like a link: accent colour + underline.
  const link = (chunks: React.ReactNode) => (
    <button type="button" className={s.teaserLink} onClick={lookAtName}>
      {chunks}
    </button>
  );

  // The giggle emoji is decoration (screen readers skip it) — it says "this is a playful secret".
  const e = (chunks: React.ReactNode) => <span aria-hidden>{chunks}</span>;

  return (
    <span ref={ref} className="mono text-[13px] leading-relaxed text-muted" aria-live="polite">
      {count > 0
        ? t.rich("teaser", {
            count,
            b: (chunks) => <b className={s.num}>{chunks}</b>,
            link,
            e,
          })
        : t.rich("eggHint", { link, e })}
    </span>
  );
}
