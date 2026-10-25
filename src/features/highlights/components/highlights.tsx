import { ArrowRight } from "lucide-react";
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
      style={{ "--cv-h": "800px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <Orb color="var(--accent)" size={[520, 420]} opacity={0.1} style={{ left: "30%", top: "10%" }} />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-12">
        <div className="up flex flex-col gap-[18px]">
          <SectionLabel>✦ {t("label")}</SectionLabel>
          <h2 className="sec-h disp max-w-[900px]">
            {t("title.a")}
            <span className="it sec-it text-lilac">{t("title.b")}</span>
          </h2>
        </div>

        <div className={s.grid}>
          {stats.map((st, i) => (
            <div key={st.key} className={cn(s.card, "up-item")} style={{ "--i": i } as CSSProperties}>
              <span className="sr-only">{st.value}</span>
              <span
                aria-hidden
                className={cn(s.num, "disp")}
                style={{ color: st.color, "--to": st.value } as CSSProperties}
              />
              <span className="disp text-xl leading-tight font-[650]">{t(`stats.${st.key}.title`)}</span>
              <span className="text-sm text-muted">{t(`stats.${st.key}.text`)}</span>
            </div>
          ))}

          <div className={cn(s.card, s.wide, "up-item")}>
            <span className="flex items-center gap-3.5">
              <span className="c-dot" aria-hidden />
              <span className="flex flex-col gap-0.5">
                <span className="disp text-[22px] font-[650]">{t("job.title")}</span>
                <span className="text-sm text-muted">{t("job.text")}</span>
              </span>
            </span>
            <a className="lnk text-[15px] text-accent-ink" href="#work">
              {t("job.cta")}
              <ArrowRight className="flip" size={14} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
