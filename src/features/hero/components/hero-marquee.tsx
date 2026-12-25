import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import s from "./hero.module.css";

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
              <span className="text-accent-ink">✦</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
