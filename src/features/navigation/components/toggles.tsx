"use client";

import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getPathname, usePathname } from "@/i18n/navigation";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/cn";
import { playSound } from "@/shared/sound/sound-engine";
import { play } from "@/shared/sound/use-sound";
import { applyTheme, getTheme, persistTheme, usePreferences } from "@/shared/stores/preferences-store";
import { runViewTransition, waitForAttribute } from "@/shared/utils/view-transition";
import s from "./navigation.module.css";

/** Downloads the other script's font files while the browser is idle, so the switch doesn't wait on them. */
function warmFonts(next: string) {
  const arabic = next === "ar";
  for (const face of document.fonts) {
    if (face.status === "unloaded" && face.unicodeRange.toUpperCase().includes("U+0600") === arabic)
      void face.load().catch(() => {});
  }
}

const origin = (e: React.MouseEvent) => ({ x: e.clientX, y: e.clientY });

export function LanguageToggle({ label, aria }: { label: string; aria: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = locale === "ar" ? "en" : "ar";
  // The other language's URL: "/" for English, "/ar" for Arabic. Built here (not with next-intl's `router.*({ locale })`,
  // which always adds the prefix and so would go through the "/en" → "/" redirect).
  const target = getPathname({ href: pathname, locale: next });
  const prefetch = () => router.prefetch(target);

  // Warm the other language's page once the browser is idle, so the switch doesn't wait on the network.
  // (Hover alone never fires on touch screens.)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => {
      prefetch();
      warmFonts(next);
    });
    return () => cancel(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={aria}
      lang={next}
      onMouseEnter={prefetch}
      onPointerDown={prefetch}
      onFocus={prefetch}
      onClick={() => {
        // Sound + analytics are not needed for the first frame: run them once the transition has started.
        window.setTimeout(() => {
          play("chime");
          track("language_switch", { to: next });
        }, 0);
        // The page re-mounts in the new language: don't replay its entrance animations (RootState re-applies
        // this flag to <html> after the swap — setting it now would only force an extra full-page style recalc).
        try {
          sessionStorage.setItem("fn-switched", "1");
        } catch {
          /* ignore */
        }
        runViewTransition("lang", async () => {
          router.replace(`${target}${window.location.hash}`, { scroll: false });
          await waitForAttribute(document.documentElement, "lang", next);
        });
      }}
    >
      {label}
    </button>
  );
}

export function ThemeToggle({ aria }: { aria: string }) {
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={aria}
      onClick={(e) => {
        const next = getTheme() === "light" ? "dark" : "light";
        runViewTransition("theme", () => applyTheme(next), origin(e));
        window.setTimeout(() => {
          persistTheme(next);
          play("chime");
          track("theme_switch", { to: next });
        }, 0);
      }}
    >
      <Sun className={s.sun} size={18} strokeWidth={2} aria-hidden />
      <Moon className={s.moon} size={18} strokeWidth={2} aria-hidden />
    </button>
  );
}

export function SoundToggle({ aria }: { aria: string }) {
  const sound = usePreferences((st) => st.sound);
  const toggle = usePreferences((st) => st.toggleSound);

  return (
    <button
      type="button"
      className={cn("icon-btn", sound && "on")}
      aria-label={aria}
      aria-pressed={sound}
      onClick={() => {
        toggle();
        if (!sound) playSound("chime");
      }}
    >
      {sound ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
    </button>
  );
}
