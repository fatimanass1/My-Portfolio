"use client";

import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";
import { projects, type Project } from "../data/projects";
import s from "./case-study.module.css";

const delay = (d: number) => ({ animationDelay: `${d}s` }) as CSSProperties;

/** Full-screen case study for one project. Loaded on demand (code-split). */
export default function CaseStudy({ project }: { project: Project }) {
  const t = useTranslations("work");
  const common = useTranslations("common");
  const closeCase = useUi((st) => st.closeCase);
  const openCase = useUi((st) => st.openCase);
  const scroller = useRef<HTMLDivElement>(null);

  useOverlay(true, closeCase, scroller);

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const p = (key: string) => t(`projects.${project.slug}.${key}` as Parameters<typeof t>[0]);
  const features = t.raw(`projects.${project.slug}.features`) as string[];
  const num = (i: number) => String(i).padStart(2, "0");

  const label = (i: number, text: string) => (
    <span className="mono text-[13px]" style={{ color: project.theme.ink }}>
      {num(i)} — {text}
    </span>
  );

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  return (
    <div
      ref={scroller}
      tabIndex={-1}
      className={cn(s.case, "outline-none")}
      role="dialog"
      aria-modal="true"
      aria-label={p("title")}
    >
      <div className={s.top}>
        <button type="button" className={s.x} onClick={closeCase}>
          <ArrowLeft className="flip" size={18} aria-hidden />
          {t("case.back")}
        </button>
        <span className="mono text-[13px] text-muted2" dir="ltr">
          {num(index + 1)} / {num(projects.length)}
        </span>
        <button type="button" className={cn(s.x, s.xRound)} onClick={closeCase} aria-label={common("close")}>
          <X size={18} aria-hidden />
        </button>
      </div>

      <div className={s.body} key={project.slug}>
        <div className="flex flex-col gap-[22px]">
          <span className={cn("pill self-start", s.up)} style={{ color: project.theme.ink, ...delay(0.35) }}>
            {p("kind")}
          </span>
          <h1 className={cn(s.title, s.up, "disp")} style={delay(0.45)}>
            {p("title")}
          </h1>
          <p className={cn("m-0 max-w-[720px] text-[21px] leading-relaxed text-muted", s.up)} style={delay(0.55)}>
            {p("overview")}
          </p>
        </div>

        <div className={cn(s.meta, s.up)} style={delay(0.65)}>
          {(
            [
              ["role", p("role")],
              ["stack", project.stack],
              ["type", p("type")],
              ["year", project.year],
            ] as const
          ).map(([key, value]) => (
            <div key={key}>
              <span className="mono text-xs text-muted2">{t(`case.${key}`)}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
        </div>

        <div className={cn(s.hero, s.up)} style={{ background: project.theme.grad, ...delay(0.75) }}>
          <div
            className={s.blob}
            aria-hidden
            style={{ "--c": "#ffffff", width: 340, height: 340, left: -60, top: -80 } as CSSProperties}
          />
          <div
            className={s.blob}
            aria-hidden
            style={
              {
                "--c": project.theme.blob,
                width: 300,
                height: 300,
                right: -40,
                bottom: -100,
                animationDelay: "-5s",
              } as CSSProperties
            }
          />
          <div className={s.win} dir="ltr">
            <div className={s.winBar}>
              <span className="win-dots">
                <span />
                <span />
                <span />
              </span>
            </div>
            <div className={s.shotBox}>
              <Image
                src={project.cover}
                alt={p("title")}
                fill
                quality={80}
                placeholder="blur"
                sizes="(max-width: 1120px) 80vw, 820px"
                className={s.shot}
              />
            </div>
          </div>
        </div>

        <div className={cn(s.two, "up")}>
          <div className="flex flex-col gap-4">
            {label(1, t("case.contribution"))}
            <p className={cn(s.lead, "disp")}>{p("contribution")}</p>
          </div>
        </div>

        <div className="up flex flex-col gap-7">
          {label(2, t("case.features"))}
          <div className={s.feats}>
            {features.map((f) => (
              <div key={f} className={s.feat}>
                <span className={s.check} style={{ background: project.theme.blob }}>
                  <Check size={16} strokeWidth={2.5} color="#0B0D0C" aria-hidden />
                </span>
                {f}
              </div>
            ))}
          </div>
        </div>

        {project.gallery && (
          <div className="up flex flex-col gap-7">
            {label(3, t("case.gallery"))}
            <div className={s.gallery}>
              {project.gallery.map((img, i) => (
                <Image
                  key={i}
                  src={img}
                  alt={p(i ? "alt2" : "alt1")}
                  quality={80}
                  placeholder="blur"
                  sizes="(max-width: 760px) 92vw, 540px"
                  className={s.galleryImg}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5">
          {project.live ? (
            <a href={project.live} target="_blank" rel="noopener" className="btn btn-primary">
              {t("live")}
            </a>
          ) : (
            <span className="mono text-sm text-muted2">{t("internal")}</span>
          )}
        </div>

        <button
          type="button"
          className={s.next}
          onClick={() => {
            play("whoosh");
            openCase(next.slug);
          }}
        >
          <span className="flex flex-col gap-2">
            <span className="mono text-[13px] text-muted2">{t("case.next")}</span>
            <span className={cn(s.nextTitle, "disp")}>{t(`projects.${next.slug}.title`)}</span>
          </span>
          <ArrowRight className={s.arrow} size={56} strokeWidth={1.6} aria-hidden />
        </button>
      </div>
    </div>
  );
}
