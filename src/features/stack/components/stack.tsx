import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { techRows } from "../data/tech";
import s from "./stack.module.css";

/**
 * The marquee scrolls its track by -50%, which only loops without a gap if ONE copy of the content is at least as
 * wide as the screen. So each row is repeated until it is wider than COVER_PX (a bit more than the widest screen),
 * and the speed is kept constant in px/s however long the row is.
 * Widths are estimated (≈88px of padding + dot + gap per tag, ≈10.2px per character) and deliberately a little low.
 */
const COVER_PX = 2600;
const SPEED = 29; // px per second — the pace the marquee always had
const estimateWidth = (row: [string, string][]) => row.reduce((w, [name]) => w + 88 + name.length * 10.2, 0);

function loopOf(row: [string, string][]) {
  const copies = Math.max(1, Math.ceil(COVER_PX / (0.9 * estimateWidth(row))));
  const set = Array.from({ length: copies }, () => row).flat();
  return { set, seconds: Math.round(estimateWidth(set) / SPEED) };
}

export async function Stack() {
  const t = await getTranslations("stack");

  return (
    <section
      aria-label={t("title")}
      className="sec cv-auto relative overflow-hidden pt-20 pb-[120px]"
      style={{ "--cv-h": "292px", "--cv-hm": "164px" } as CSSProperties}
    >
      <div className="up mx-auto mb-12 flex max-w-[var(--max-w)] flex-wrap items-end justify-between gap-5 px-6">
        <h2 className="disp m-0 text-[clamp(32px,4vw,56px)] leading-[1.1] font-bold tracking-[-0.03em]">
          {t("title")}
        </h2>
        <span className="mono hov-hint text-[13px] text-muted2">{t("hint")}</span>
      </div>

      <div dir="ltr" className={s.rows}>
        {techRows.map((row, r) => {
          const { set, seconds } = loopOf(row);
          return (
            <div key={r} className="mrow up-item overflow-hidden py-2" style={{ "--i": r } as CSSProperties}>
              <div className={cn("track gap-4 pe-4", r === 1 && "rev")} style={{ animationDuration: `${seconds}s` }}>
                {[...set, ...set].map(([name, color], i) => (
                  <span key={i} className={s.tech} aria-hidden={i >= row.length || undefined}>
                    <span className={s.dot} style={{ background: color }} />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
