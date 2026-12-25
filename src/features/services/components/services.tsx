import { CodeXml, LayoutGrid, PenTool, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import s from "./services.module.css";

type Item = { title: string; text: string };

const icons: LucideIcon[] = [CodeXml, PenTool, LayoutGrid];

export async function Services() {
  const t = await getTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    <section
      id="services"
      className="sec cv-auto relative px-6 pt-[120px] pb-[140px]"
      style={{ background: "var(--sec2)", "--cv-h": "472px", "--cv-hm": "730px" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <Orb color="var(--accent)" size={[640, 360]} opacity={0.08} style={{ left: "20%", top: "30%" }} />
      </div>

      <div className="relative mx-auto flex max-w-[var(--max-w)] flex-col gap-14">
        <div className="up flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-[18px]">
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 className="sec-h disp">
              {t("title.a")}
              <span className="it sec-it text-accent-ink">{t("title.b")}</span>
            </h2>
          </div>
          <span className="mono hov-hint text-[13px] text-muted2">{t("hint")}</span>
        </div>

        <div className={s.grid}>
          {items.map((item, i) => {
            const Icon = icons[i];
            return (
              <article key={item.title} className={cn(s.card, "up-item")} style={{ "--i": i } as CSSProperties}>
                <div className={s.inner}>
                  <span className={cn(s.num, "disp")} aria-hidden>
                    0{i + 1}
                  </span>
                  <div className={s.icon}>
                    <Icon size={28} strokeWidth={1.7} aria-hidden />
                  </div>
                  <h3 className={cn(s.title, "disp")}>{item.title}</h3>
                  <p className="m-0 text-base text-muted">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
