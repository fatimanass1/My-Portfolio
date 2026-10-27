import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import { SparkleIcon } from "@/shared/components/brand-icons";
import { SplashGate } from "./splash-gate";
import s from "./splash.module.css";

/**
 * Intro: the favicon's mark (an italic "f" on a lime circle) blooms, then the circle floods the screen.
 * Plain HTML + CSS only — no JavaScript animation.
 */
export async function Splash() {
  const [t, common] = await Promise.all([getTranslations("splash"), getTranslations("common")]);

  return (
    <SplashGate>
      <div className={cn(s.splash, s.wall)} aria-hidden />
      <div className={cn(s.splash, s.panel)} role="status" aria-label={t("loading")}>
        <div className={s.sp}>
          <div className={s.mark}>
            <span className={s.ring} />
            <span className={s.pulse} />
            <span className={s.dot} />
            <svg className={s.f} viewBox="0 0 64 64" aria-hidden>
              <path
                transform="translate(32 32) scale(0.02130 -0.02130) translate(-426.0 -503.0)"
                fill="#0B0D0C"
                d="M222 836H60L72 905L241 944L264 1066Q301 1264 408.0 1353.0Q515 1442 693 1442Q784 1442 852 1421L813 1199H749L737 1311Q716 1332 681 1332Q628 1332 595.0 1278.5Q562 1225 538 1098L509 940H715L697 836H491L269 -436H0Z"
              />
            </svg>
            <SparkleIcon className={cn(s.st, s.s1)} size={20} style={{ color: "#C9B3F5" }} aria-hidden />
            <SparkleIcon className={cn(s.st, s.s2)} size={14} style={{ color: "#F7B99A" }} aria-hidden />
            <SparkleIcon className={cn(s.st, s.s3)} size={17} style={{ color: "#8FD3F4" }} aria-hidden />
            <SparkleIcon className={cn(s.st, s.s4)} size={12} style={{ color: "var(--accent)" }} aria-hidden />
          </div>
          <div className={s.txt}>
            <span className={cn(s.name, "disp")}>{common("name")}</span>
            <span className={cn(s.role, "mono")}>{common("role")}</span>
            <span className={cn(s.bar, "mono")} dir="ltr" aria-hidden>
              <i />
              <b className={s.n}>
                <span>
                  {Array.from({ length: 101 }, (_, i) => (
                    <span key={i}>{i}</span>
                  ))}
                </span>
              </b>
            </span>
            <span className={cn(s.msg, "mono")} aria-hidden>
              {t("loading")}
            </span>
          </div>
        </div>
      </div>
    </SplashGate>
  );
}
