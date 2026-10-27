import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BackToTopLink } from "@/shared/components/back-to-top-link";
import s from "./effects.module.css";

/**
 * Reading progress: a thin gradient bar on top + a "back to top" ring.
 * Pure CSS scroll-driven animations (a JS fallback lives in <ClientEffects />).
 */
export async function ScrollProgress() {
  const common = await getTranslations("common");
  return (
    <>
      <div className={s.bar} aria-hidden />
      <BackToTopLink className={s.ring} aria-label={common("backToTop")}>
        <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="28" cy="28" r="22" fill="none" stroke="var(--line2)" strokeWidth="3" />
          <circle
            className={s.ringProgress}
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            transform="rotate(-90 28 28)"
          />
        </svg>
        <ArrowUp size={20} aria-hidden />
      </BackToTopLink>
    </>
  );
}
