import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import s from "./hero.module.css";

const STAR_COLORS = ["var(--accent-ink)", "var(--lilac)", "var(--peach)"];

/** Big scrolling band of keywords under the hero. */
export async function HeroMarquee() {
  const t = await getTranslations("hero");
  const words = t.raw("marquee") as string[];
  const items = [...words, ...words]; // duplicated for a seamless loop

  return (
    <div aria-hidden dir="ltr" className={cn(s.band, "up-item")} data-loop-zone>
      <div className={cn("track disp", s.bandTrack)}>
        {items.map((w, i) => {
          const k = i % words.length;
          return (
            <span key={i} className="contents">
              <span className={k % 2 ? "m-out" : undefined}>{w}</span>
              <span style={{ color: STAR_COLORS[k % 3] }}>✦</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
