"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { playSound } from "@/shared/sound/sound-engine";
import { usePreferences } from "@/shared/stores/preferences-store";
import { useClickBursts } from "../hooks/use-click-bursts";
import { useSectionLanding } from "../hooks/use-section-landing";
import s from "./effects.module.css";

const HOVER_TARGETS = "a,button,.pill,[data-sound]";

/** Module-level so React Strict Mode (double effects) and re-mounts still print the message once per page load. */
let consoleHintLogged = false;

/**
 * Global, invisible-until-used effects:
 * - restores saved preferences (sound on/off)
 * - section links land exactly on their section
 * - click fireworks + click / hover sounds
 * - fallbacks for browsers without scroll-driven animations
 * - a friendly hint for developers in the console
 */
export function ClientEffects() {
  const bursts = useClickBursts();
  useSectionLanding();
  const t = useTranslations("common");
  const locale = useLocale();

  // A wink for curious developers (once per page load, dev and prod).
  useEffect(() => {
    if (consoleHintLogged) return;
    consoleHintLogged = true;
    console.log(
      `%c${t("consoleHint.curious")} %c${t("consoleHint.action")}`,
      "font: 600 14px system-ui; color:#BEE27C",
      "font: 14px system-ui; color:#C9B3F5",
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // Restore the saved sound preference (default: ON).
  useEffect(() => {
    void usePreferences.persist.rehydrate();
  }, []);

  // Tiny "tick" when hovering interactive things (desktop only).
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let last: Element | null = null;
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(HOVER_TARGETS) ?? null;
      if (el === last) return;
      last = el;
      if (el && usePreferences.getState().sound) playSound("hover");
    };
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => document.removeEventListener("mouseover", onOver);
  }, []);

  // Pause looping animations while their section is off-screen, and while the tab is hidden
  // (saves CPU/GPU, battery and scroll smoothness). Every section is watched, plus anything with [data-loop-zone].
  // Only time-based loops are paused: scroll-driven animations must stay tied to the scroll position.
  useEffect(() => {
    const paused = new Map<Element, Animation[]>();
    const isLoop = (a: Animation) =>
      a.timeline === document.timeline &&
      a.playState === "running" &&
      a.effect?.getComputedTiming().iterations === Infinity;

    // A marquee row the pointer is on stays paused (see the hover effect below).
    const isHovered = (a: Animation) => !!(a.effect as KeyframeEffect | null)?.target?.closest?.(".mrow:hover");

    const pause = (root: Element) => {
      if (paused.has(root)) return;
      const loops = root.getAnimations({ subtree: true }).filter(isLoop);
      loops.forEach((a) => a.pause());
      paused.set(root, loops);
    };
    const resume = (root: Element) => {
      paused.get(root)?.forEach((a) => a.playState === "paused" && !isHovered(a) && a.play());
      paused.delete(root);
    };

    const visible = new Set<Element>();
    const zones = document.querySelectorAll<HTMLElement>("[data-loop-zone], main > section");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            visible.add(en.target);
            if (!document.hidden) resume(en.target);
          } else {
            visible.delete(en.target);
            pause(en.target);
          }
        }),
      { rootMargin: "200px 0px" },
    );
    zones.forEach((z) => io.observe(z));

    const onVisibility = () => visible.forEach((z) => (document.hidden ? pause(z) : resume(z)));
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      paused.forEach((_, root) => resume(root));
    };
  }, []);

  // "Hover to pause" on the marquee rows. The CSS rule (`.mrow:hover .track { animation-play-state: paused }`) stops
  // working once the effect above has paused/played the same animation from script (script overrides the CSS
  // play state), so the pause is done here, with the same API.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let current: Element | null = null;
    const setRunning = (row: Element, run: boolean) =>
      row
        .getAnimations({ subtree: true })
        .filter((a) => a.timeline === document.timeline && a.effect?.getComputedTiming().iterations === Infinity)
        .forEach((a) => (run ? a.play() : a.pause()));
    const onOver = (e: MouseEvent) => {
      const row = (e.target as Element | null)?.closest?.(".mrow") ?? null;
      if (row === current) return;
      if (current) setRunning(current, true);
      current = row;
      if (row) setRunning(row, false);
    };
    const onLeaveWindow = (e: MouseEvent) => {
      if (e.relatedTarget || !current) return;
      setRunning(current, true);
      current = null;
    };
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onLeaveWindow, { passive: true });
    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onLeaveWindow);
      if (current) setRunning(current, true);
    };
  }, []);

  // Fallbacks: scroll progress + scroll reveals for browsers without animation-timeline.
  useEffect(() => {
    const root = document.documentElement;
    const cleanups: (() => void)[] = [];

    if (!CSS.supports("animation-timeline: scroll()")) {
      let frame = 0;
      const update = () => {
        frame = 0;
        const max = root.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        root.style.setProperty("--sp", p.toFixed(4));
        root.style.setProperty("--ring-o", p > 0.04 ? "1" : "0");
        root.style.setProperty("--ring-v", p > 0.04 ? "visible" : "hidden");
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    if (!CSS.supports("animation-timeline: view()")) {
      root.classList.add("js-reveal");
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      document.querySelectorAll(".up, .jin, .up-item").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <>
      {bursts.map((b) => (
        <div key={b.id} className={s.burst} aria-hidden style={{ left: b.x, top: b.y }}>
          <span className={s.bloom} style={{ "--c": b.colors[0] } as CSSProperties} />
          <span className={s.ringFx} style={{ borderColor: b.colors[0] }} />
          <span className={cn(s.ringFx, s.r2)} style={{ borderColor: b.colors[1] }} />
          <span className={cn(s.ringFx, s.r3)} style={{ borderColor: b.colors[2] }} />
          {b.sparks.map((p, i) => (
            <span key={i} className={s.arm} style={{ transform: `rotate(${p.angle.toFixed(1)}deg)` }}>
              <span
                className={cn(s.spark, p.reach && s[p.reach])}
                style={{
                  width: p.size,
                  height: p.size,
                  background: p.color,
                  boxShadow: `0 0 10px ${p.color}`,
                  animationDelay: `${p.delay.toFixed(2)}s`,
                }}
              />
            </span>
          ))}
        </div>
      ))}
    </>
  );
}
