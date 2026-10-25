import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import { SplashGate } from "./splash-gate";
import s from "./splash.module.css";

export async function Splash() {
  const [t, common] = await Promise.all([getTranslations("splash"), getTranslations("common")]);

  return (
    <SplashGate>
      <div className={cn(s.splash, s.wall)} aria-hidden />
      <div className={cn(s.splash, s.panel)} role="status" aria-label={t("loading")}>
        <div className={s.inner}>
          <div className={s.mark}>
            <svg className={s.ring} viewBox="0 0 120 120" aria-hidden>
              <defs>
                <linearGradient id="spg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--accent)" />
                  <stop offset=".5" stopColor="#C9B3F5" />
                  <stop offset="1" stopColor="#F7B99A" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="54" fill="none" stroke="var(--line2)" strokeWidth="1.5" />
              <circle
                className={s.arc}
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="url(#spg)"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={1}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <span className={cn(s.logo, "disp")} dir="ltr">
              fn<span style={{ color: "var(--accent-ink)" }}>.</span>
            </span>
          </div>
          <span className={cn(s.name, "mono")}>{common("name")}</span>
        </div>
      </div>
    </SplashGate>
  );
}
