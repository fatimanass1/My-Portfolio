import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import { projects } from "../data/projects";
import { casePath } from "../data/slugs";
import { CardTilt } from "./card-tilt";
import { CaseButton } from "./case-button";
import s from "./work.module.css";

export async function Work() {
  const [t, locale] = await Promise.all([getTranslations("work"), getLocale()]);

  return (
    <section
      id="work"
      className="sec cv-auto relative px-6 py-[120px]"
      style={{ "--cv-h": "3483px", "--cv-hm": "3415px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <div
          className="gridbg"
          style={{ maskImage: "linear-gradient(180deg, transparent, #000 10%, #000 90%, transparent)" }}
        />
        <Orb color="var(--violet)" size={600} opacity={0.16} style={{ left: -200, top: "20%" }} />
        <Orb color="var(--accent)" size={560} opacity={0.12} delay="-7s" style={{ right: -200, top: "55%" }} />
        <Orb color="#F4A6C0" size={500} opacity={0.12} delay="-3s" style={{ left: "20%", bottom: -100 }} />
      </div>

      <div className="relative mx-auto max-w-[var(--max-w)]">
        <div className="up mb-16 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-[18px]">
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 className="sec-h disp">{t("title")}</h2>
          </div>
          <span className="mono hov-hint text-[13px] text-muted2">{t("hint")}</span>
        </div>

        {projects.map((p, i) => {
          const n = String(i + 1).padStart(2, "0");
          const title = t(`projects.${p.slug}.title`);
          return (
            <CardTilt key={p.slug} style={{ "--i": i, background: p.theme.card } as CSSProperties}>
              <span className={s.glare} aria-hidden />
              <span className={cn(s.bignum, "disp")} aria-hidden>
                {n}
              </span>

              <div className={cn(s.grid, "up")}>
                <div className="flex flex-col gap-[22px] max-sm:gap-3">
                  <div className="flex items-center gap-3">
                    <span className="mono text-[13px]" style={{ color: p.theme.ink }}>
                      {n}
                    </span>
                    <span className="pill">{t(`projects.${p.slug}.kind`)}</span>
                  </div>
                  <h3 className={cn(s.title, "disp")}>{title}</h3>
                  <p className="m-0 max-w-[460px] text-[17px] text-muted max-sm:line-clamp-3 max-sm:text-sm max-sm:leading-snug">
                    {t(`projects.${p.slug}.desc`)}
                  </p>
                  <div className="flex flex-wrap gap-2 max-sm:gap-1.5 max-sm:[&>span:nth-child(n+4)]:hidden">
                    {p.tags.map((tag) => (
                      <span key={tag} className="pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-6 text-[15px] max-sm:gap-4">
                    <CaseButton slug={p.slug} href={casePath(locale, p.slug)} label={t("caseBtn")} />
                    {p.live ? (
                      <a className="lnk" href={p.live} target="_blank" rel="noopener" style={{ color: p.theme.ink }}>
                        {t("live")}
                      </a>
                    ) : (
                      <span className="mono text-[13px] text-muted2">{t("internal")}</span>
                    )}
                  </div>
                </div>

                <div className={s.frame} dir="ltr">
                  <div className={s.bar}>
                    <span className="win-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className={cn(s.host, "mono")}>{p.host}</span>
                  </div>
                  <div className={s.screen} style={{ background: p.theme.screen }}>
                    <Image
                      src={p.cover}
                      alt={title}
                      fill
                      quality={80}
                      placeholder="blur"
                      sizes="(max-width: 980px) 92vw, 640px"
                      className={s.shot}
                    />
                  </div>
                </div>
              </div>
            </CardTilt>
          );
        })}
      </div>
    </section>
  );
}
