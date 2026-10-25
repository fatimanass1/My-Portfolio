"use client";

import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { playSound } from "@/shared/sound/sound-engine";
import { play } from "@/shared/sound/use-sound";
import { getTheme, setTheme, usePreferences } from "@/shared/stores/preferences-store";
import { circleTransition, waitFor } from "@/shared/utils/circle-transition";
import s from "./navigation.module.css";

const origin = (e: React.MouseEvent) => ({ x: e.clientX, y: e.clientY });

export function LanguageToggle({ label, aria }: { label: string; aria: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const next = locale === "ar" ? "en" : "ar";
  const prefetch = () => router.prefetch(pathname, { locale: next });

  // Warm the other language's page once the browser is idle, so the switch doesn't wait on the network.
  // (Hover alone never fires on touch screens.)
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(prefetch);
    return () => cancel(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, next]);

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={aria}
      lang={next}
      onMouseEnter={prefetch}
      onPointerDown={prefetch}
      onFocus={prefetch}
      onClick={(e) => {
        play("chime");
        circleTransition(origin(e), async () => {
          router.replace(`${pathname}${window.location.hash}`, { locale: next, scroll: false });
          await waitFor(() => document.documentElement.lang === next);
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
        play("chime");
        const next = getTheme() === "light" ? "dark" : "light";
        circleTransition(origin(e), () => setTheme(next));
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
