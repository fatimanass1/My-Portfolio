import { ArrowRight, ArrowUpRight, GraduationCap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import s from "./about.module.css";

export async function About() {
  const t = await getTranslations("about");
  const cares = t.raw("cares.items") as string[];

  return (
    <section
      id="about"
      className="sec cv-auto relative px-6 py-[140px]"
      style={{ "--cv-h": "974px", "--cv-hm": "1256px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <div className="dots" />
        <Orb color="var(--violet)" size={520} opacity={0.22} style={{ right: -140, top: 40 }} />
        <Orb color="var(--accent)" size={460} opacity={0.14} delay="-8s" style={{ left: -160, bottom: -80 }} />
      </div>

      <div className="relative mx-auto flex max-w-[var(--max-w)] flex-col gap-14">
        <div className="up flex flex-col gap-[18px]">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="sec-h disp max-w-[900px]">
            {t("title.a")}
            <span className="it sec-it text-lilac">{t("title.b")}</span>
            {t("title.c")}
          </h2>
        </div>

        <div className={s.bento}>
          <div
            style={{ "--i": 0 } as CSSProperties}
            className={cn("up-item tile flex flex-col justify-between gap-10", s.s4, s.r2, s.big)}
          >
            <p className={cn("disp", s.lead)}>
              {t("lead.a")}
              <span className="text-accent-ink">{t("lead.b")}</span>
              {t("lead.c")}
            </p>
            <p className="m-0 max-w-[560px] text-[17px] text-muted max-sm:text-[15px]">{t("body")}</p>
          </div>

          <div style={{ "--i": 1 } as CSSProperties} className={cn("up-item tile flex flex-col gap-3.5", s.s2)}>
            <GraduationCap size={28} strokeWidth={1.6} color="var(--lilac)" aria-hidden />
            <span className="mono text-xs text-muted2">{t("education.label")}</span>
            <span className={cn("disp", s.tileTitle)}>{t("education.title")}</span>
            <span className="text-[15px] text-muted">{t("education.text")}</span>
          </div>

          <div style={{ "--i": 2 } as CSSProperties} className={cn("up-item tile flex flex-col gap-3.5", s.s2)}>
            <ArrowUpRight className="flip" size={28} strokeWidth={1.6} color="var(--peach)" aria-hidden />
            <span className="mono text-xs text-muted2">{t("focus.label")}</span>
            <span className={cn("disp", s.tileTitle)} dir="ltr" style={{ textAlign: "start" }}>
              {t("focus.title")}
            </span>
            <span className="text-[15px] text-muted">{t("focus.text")}</span>
          </div>

          <div style={{ "--i": 3 } as CSSProperties} className={cn("up-item tile flex flex-col gap-[22px]", s.s3)}>
            <span className="mono text-xs text-muted2">{t("cares.label")}</span>
            <div className="flex flex-wrap gap-2.5">
              {cares.map((c) => (
                <span key={c} className="pill">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div style={{ "--i": 4 } as CSSProperties} className={cn("up-item tile flex flex-col gap-3.5", s.s3)}>
            <span className="mono text-xs text-muted2">{t("availability.label")}</span>
            <span className="disp flex items-center gap-3 text-[28px] leading-tight font-semibold tracking-[-0.015em]">
              <span className="c-dot" aria-hidden />
              {t("availability.title")}
            </span>
            <span className="max-w-[420px] text-[15px] text-muted">{t("availability.text")}</span>
            <a className="lnk self-start text-[15px] text-peach" href="#contact">
              {t("availability.cta")}
              <ArrowRight className="flip" size={14} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
