import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import { stats } from "../data/stats";
import s from "./highlights.module.css";

export async function Highlights() {
  const t = await getTranslations("highlights");

  return (
    <section
      id="highlights"
      aria-label={t("label")}
      className="sec cv-auto relative px-6 pt-[100px] pb-10"
      style={{ "--cv-h": "429px", "--cv-hm": "601px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <Orb color="var(--accent)" size={[520, 420]} opacity={0.07} style={{ left: "30%", top: "10%" }} />
      </div>

      <div className="relative mx-auto flex max-w-[var(--max-w)] flex-col gap-12">
        <div className="up flex flex-col gap-[18px]">
          <SectionLabel>✦ {t("label")}</SectionLabel>
          <h2 className="sec-h disp max-w-[900px]">
            {t("title.a")}
            <span className="it sec-it text-lilac">{t("title.b")}</span>
          </h2>
        </div>

        <div className={s.grid}>
          {stats.map((st, i) => (
            <div key={st.key} className={cn(s.stat, "up-item")} style={{ "--i": i } as CSSProperties}>
              <div className={s.in}>
                <span className="sr-only">
                  {st.value}
                  {st.suffix}
                </span>
                <span
                  aria-hidden
                  className={cn(s.num, "disp")}
                  style={{ color: st.color, "--to": st.value, "--suffix": `"${st.suffix}"` } as CSSProperties}
                />
                <span aria-hidden className={s.bar} style={{ background: st.color }} />
                <span className={cn(s.title, "disp")}>{t(`stats.${st.key}.title`)}</span>
                <span className={s.text}>{t(`stats.${st.key}.text`)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
