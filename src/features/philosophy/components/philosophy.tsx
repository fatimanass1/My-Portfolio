import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { parseQuote } from "../utils/parse-quote";
import s from "./philosophy.module.css";

const BORDERS = ["var(--accent)", "#C9B3F5", "#8FD3F4", "#F7B99A"];
const INKS = ["var(--accent-ink)", "var(--lilac)", "var(--sky)", "var(--peach)"];

export async function Philosophy() {
  const t = await getTranslations("philosophy");
  const words = parseQuote(t("quote"));
  const principles = t.raw("principles") as { title: string; text: string }[];

  return (
    <section className={cn(s.section, "cv-auto")} aria-label={t("label")}>
      <div className={s.pin}>
        <div className={s.orb} aria-hidden />
        <div className={s.orb2} aria-hidden />
        <div className="dots opacity-50" aria-hidden />

        <div className={s.inner}>
          <div className={s.top}>
            <span className="mono" style={{ color: "var(--accent-ink)" }}>
              ✦ {t("label")}
            </span>
            <span className={s.line} aria-hidden />
          </div>

          <div className="relative">
            <span className={cn(s.quoteMark, "disp")} aria-hidden>
              “
            </span>
            <p className={cn(s.text, "disp")}>
              {words.map((w, i) => (
                <span
                  key={i}
                  className={cn(s.word, w.highlight !== null && s.hl)}
                  style={{ animationRange: w.range, "--mark-range": w.markRange } as CSSProperties}
                >
                  {w.text}
                </span>
              ))}
            </p>
          </div>

          <span className={cn(s.sign, "mono")}>{t("sign")}</span>

          <div className={s.principles}>
            {principles.map((pr, i) => (
              <div key={pr.title} className={s.pr} style={{ borderTopColor: BORDERS[i] }}>
                <span className="mono text-xs" style={{ color: INKS[i] }}>
                  0{i + 1}
                </span>
                <b className="disp">{pr.title}</b>
                <span>{pr.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
