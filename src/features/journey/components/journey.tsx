import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import s from "./journey.module.css";

type Item = { year: string; title: string; text: string };

const DOTS: CSSProperties[] = [
  { borderColor: "var(--lilac)" },
  { borderColor: "var(--sky)" },
  { background: "var(--accent)", borderColor: "var(--accent-ink)" },
  { borderColor: "var(--peach)", borderStyle: "dashed" },
];

export async function Journey() {
  const t = await getTranslations("journey");
  const items = t.raw("items") as Item[];

  return (
    <section
      id="journey"
      className="sec cv-auto relative px-6 pt-[120px] pb-[100px]"
      style={{ background: "var(--sec4)", "--cv-h": "742px", "--cv-hm": "1004px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <div className={s.stripes} />
        <Orb color="var(--violet)" size={520} opacity={0.2} style={{ right: -120, top: "20%" }} />
      </div>

      <div className={s.layout}>
        <div className={cn(s.head, "up flex flex-col gap-[18px]")}>
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="sec-h disp">
            {t("title.a")}
            <span className="it sec-it text-lilac">{t("title.b")}</span>
          </h2>
          <p className="m-0 max-w-[400px] text-[17px] text-muted max-sm:text-[15px]">{t("text")}</p>
        </div>

        <div className={s.timeline}>
          <div className={s.rail} aria-hidden>
            <div className={s.fill} />
          </div>
          <ol className="m-0 list-none p-0">
            {items.map((it, i) => (
              <li key={it.title} className={cn(s.item, "jin")}>
                <span className={s.dot} style={DOTS[i]} aria-hidden />
                <div className={s.card}>
                  <span className="mono text-[13px] text-muted2">{it.year}</span>
                  <h3 className={cn(s.title, "disp")}>{it.title}</h3>
                  <p className="m-0 text-muted">{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
