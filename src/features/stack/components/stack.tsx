import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { techRows } from "../data/tech";
import s from "./stack.module.css";

export async function Stack() {
  const t = await getTranslations("stack");

  return (
    <section
      aria-label={t("title")}
      className="sec cv-auto relative overflow-hidden pt-20 pb-[120px]"
      style={{ "--cv-h": "420px" } as CSSProperties}
    >
      <div className="up mx-auto mb-12 flex max-w-[1240px] flex-wrap items-end justify-between gap-5 px-6">
        <h2 className="disp m-0 text-[clamp(32px,4vw,56px)] leading-[1.1] font-bold tracking-[-0.03em]">
          {t("title")}
        </h2>
        <span className="mono hov-hint text-[13px] text-muted2">{t("hint")}</span>
      </div>

      <div dir="ltr" className={s.rows}>
        {techRows.map((row, r) => (
          <div key={r} className="mrow up-item overflow-hidden py-2" style={{ "--i": r } as CSSProperties}>
            <div className={cn("track gap-4", r === 1 && "rev")} style={{ animationDuration: r ? "46s" : "40s" }}>
              {[...row, ...row].map(([name, color], i) => (
                <span key={i} className={s.tech} aria-hidden={i >= row.length || undefined}>
                  <span className={s.dot} style={{ background: color }} />
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
