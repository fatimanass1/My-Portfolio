import { ArrowRight, FileText } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { SparkleIcon } from "@/shared/components/brand-icons";
import { OpenCvButton } from "@/shared/components/open-cv-button";
import { Orb } from "@/shared/components/orb";
import { HeroShell } from "./hero-shell";
import { LayersScene } from "./layers-scene";
import { NameTrigger } from "./name-trigger";
import s from "./hero.module.css";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/** Splits a word into animated letters (delay grows per letter). */
const letters = (word: string, base: number, offset: number) =>
  word.split("").map((c, i) => ({
    c,
    k: `L${offset + i}`,
    d: `${(base + i * 0.06).toFixed(2)}s`,
    fd: `${(-(offset + i) * 0.3).toFixed(2)}s`,
  }));

function EnglishName({ first, last, full }: { first: string; last: string; full: string }) {
  const lines = [letters(first, 2.35, 0), letters(last, 2.7, 6)];
  return (
    <>
      <h1 className={cn(s.name, s.outline, "disp")} aria-label={full}>
        {lines.map((line, li) => (
          <span key={li} className={li ? s.line2 : s.line} aria-hidden>
            {line.map((l) => (
              <span key={l.k} data-letter className={cn(s.ltr, l.k)} style={{ "--d": l.d } as CSSProperties}>
                {l.c}
              </span>
            ))}
          </span>
        ))}
      </h1>
      <div className={cn(s.name, s.ink, "disp")} aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className={li ? s.line2 : s.line}>
            {line.map((l) => (
              <span key={l.k} className={cn(s.ik, l.k)} style={{ animationDelay: l.fd }}>
                {l.c}
              </span>
            ))}
          </span>
        ))}
      </div>
    </>
  );
}

const calliDelay = (draw: number, fill: number) =>
  ({
    animationDelay: `max(0s, calc(${draw}s - var(--intro-skip, 0s))), max(0s, calc(${fill}s - var(--intro-skip, 0s)))`,
  }) as CSSProperties;

function ArabicName({ first, last, full }: { first: string; last: string; full: string }) {
  return (
    <>
      <h1 className="sr-only">{full}</h1>
      <svg className={s.calliSvg} viewBox="0 0 640 400" aria-hidden>
        <defs>
          <linearGradient id="cg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--accent-ink)" />
            <stop offset=".5" stopColor="var(--lilac)" />
            <stop offset="1" stopColor="var(--peach)" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-0.3 0; 0.3 0; -0.3 0"
              dur="7s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
        <text
          className={s.calliText}
          x="400"
          y="175"
          textAnchor="middle"
          fontSize="190"
          fill="url(#cg)"
          stroke="url(#cg)"
          style={calliDelay(2.4, 4.2)}
        >
          {first}
        </text>
        <text
          className={s.calliText}
          x="250"
          y="360"
          textAnchor="middle"
          fontSize="170"
          fill="url(#cg)"
          stroke="url(#cg)"
          style={calliDelay(3.2, 4.8)}
        >
          {last}
        </text>
      </svg>
    </>
  );
}

const sparks: { left: string; top: string; size: number; color: string; delay?: string }[] = [
  { left: "8%", top: "24%", size: 18, color: "var(--accent)" },
  { left: "46%", top: "16%", size: 12, color: "var(--lilac)", delay: "-1s" },
  { left: "52%", top: "78%", size: 14, color: "var(--peach)", delay: "-2.1s" },
  { left: "4%", top: "82%", size: 16, color: "var(--lilac)", delay: "-1.7s" },
];

export async function Hero() {
  const [t, common, locale] = await Promise.all([getTranslations("hero"), getTranslations("common"), getLocale()]);
  const rtl = locale === "ar";
  const full = common("name");

  return (
    <HeroShell>
      <div aria-hidden className="gridbg gridmove" />
      <div aria-hidden className={cn(s.para, s.para1)}>
        <Orb color="var(--accent)" size={520} opacity={0.22} style={{ left: -120, top: 80 }} />
        <Orb color="var(--violet)" size={460} opacity={0.28} delay="-6s" style={{ right: -80, top: -60 }} />
      </div>
      <div aria-hidden className={cn(s.para, s.para2)}>
        <Orb color="#F7B99A" size={380} opacity={0.2} delay="-11s" style={{ right: "22%", bottom: -160 }} />
      </div>
      <div aria-hidden className={s.glow} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {sparks.map((sp, i) => (
          <SparkleIcon
            key={i}
            size={sp.size}
            className="spark"
            style={{ left: sp.left, top: sp.top, color: sp.color, animationDelay: sp.delay }}
          />
        ))}
      </div>

      <div className={s.grid}>
        <div className="flex min-w-0 flex-col gap-8">
          <div className={cn(s.eyebrow, "fade-in mono")} style={delay("2.2s")}>
            <span className={s.dot} />
            {t("eyebrow")}
          </div>

          <NameTrigger className={rtl ? s.calli : s.nameBox} oneMore={t("oneMore")}>
            {rtl ? (
              <ArabicName first={common("first")} last={common("last")} full={full} />
            ) : (
              <EnglishName first={common("first")} last={common("last")} full={full} />
            )}
          </NameTrigger>

          <p className={cn(s.intro, "fade-in")} style={delay("3.3s")}>
            {t("intro")}
          </p>

          <div className="fade-in flex flex-wrap gap-3" style={delay("3.5s")}>
            <a href="#work" className="btn btn-primary">
              {t("seeWork")}
              <ArrowRight className="flip" size={18} aria-hidden />
            </a>
            <OpenCvButton className="btn btn-cv">
              {common("viewCv")}
              <FileText size={18} aria-hidden />
            </OpenCvButton>
            <a href="#contact" className="btn btn-ghost">
              {t("touch")}
            </a>
          </div>
        </div>

        <LayersScene
          labels={{
            design: t("layers.design"),
            code: t("layers.code"),
            ui: t("layers.ui"),
            hint: t("layers.hint"),
            hire: t("layers.hire"),
          }}
          name={full}
          role={common("role")}
          dir={rtl ? "rtl" : "ltr"}
        />
      </div>

      <div
        className="fade-in mono relative mx-auto mt-[70px] flex max-w-[1240px] flex-wrap items-center justify-between gap-6 text-[13px] text-muted2"
        style={delay("3.8s")}
      >
        <div className="flex items-center gap-3.5">
          <span className={s.scrollLine} />
          <span>{t("scroll")}</span>
        </div>
        <span>{t("edu")}</span>
      </div>
    </HeroShell>
  );
}
