import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import { cn } from "@/lib/cn";
import { GuestbookBoard } from "./guestbook-board";
import s from "./guestbook.module.css";

export async function Guestbook() {
  const t = await getTranslations("guestbook");

  return (
    <section
      id="guestbook"
      className={cn("sec cv-auto relative px-6 py-[120px]", s.section)}
      style={{ background: "var(--sec4)" } as CSSProperties}
    >
      <div className="deco" aria-hidden>
        <div className="dots" />
        <Orb color="var(--accent)" size={520} opacity={0.14} style={{ left: -160, top: "10%" }} />
        <Orb color="#F4A6C0" size={460} opacity={0.16} delay="-6s" style={{ right: -120, bottom: 0 }} />
      </div>

      <div className="relative mx-auto flex max-w-[var(--max-w)] flex-col gap-14">
        <div className="up flex flex-col gap-[18px]">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 className="sec-h disp">
            {t("title.a")}
            <span className="it sec-it text-pink">{t("title.b")}</span>
          </h2>
          <p className="m-0 max-w-[520px] text-[17px] text-muted">{t("text")}</p>
        </div>

        <GuestbookBoard />
      </div>
    </section>
  );
}
