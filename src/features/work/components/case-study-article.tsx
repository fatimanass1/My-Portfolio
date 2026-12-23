import { Check } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Project } from "../data/projects";
import s from "./case-study.module.css";

const delay = (d: number) => ({ animationDelay: `${d}s` }) as CSSProperties;

/**
 * The content of one case study. Shared by the overlay (case-study.tsx, in the browser) and the project's own page
 * (case-study-page.tsx, on the server), so the two can never drift apart.
 * `animated` plays the staggered entrance that follows the overlay's curtain; a page shows its content at once.
 */
export function CaseStudyArticle({ project, animated = false }: { project: Project; animated?: boolean }) {
  const t = useTranslations("work");
  const p = (key: string) => t(`projects.${project.slug}.${key}` as Parameters<typeof t>[0]);
  const features = t.raw(`projects.${project.slug}.features`) as string[];
  const up = animated && s.up;

  const label = (i: number, text: string) => (
    <span className="mono text-[13px]" style={{ color: project.theme.ink }}>
      {String(i).padStart(2, "0")} — {text}
    </span>
  );

  return (
    <>
      <div className="flex flex-col gap-[22px]">
        <span className={cn("pill self-start", up)} style={{ color: project.theme.ink, ...delay(0.35) }}>
          {p("kind")}
        </span>
        <h1 className={cn(s.title, up, "disp")} style={delay(0.45)}>
          {p("title")}
        </h1>
        <p className={cn("m-0 max-w-[720px] text-[21px] leading-relaxed text-muted", up)} style={delay(0.55)}>
          {p("overview")}
        </p>
      </div>

      <div className={cn(s.meta, up)} style={delay(0.65)}>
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

      <div className={cn(s.hero, up)} data-loop-zone style={{ background: project.theme.grad, ...delay(0.75) }}>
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
    </>
  );
}
