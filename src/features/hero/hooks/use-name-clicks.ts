"use client";

import { useCallback, useRef, useState } from "react";
import { track } from "@/lib/analytics/track";
import { play } from "@/shared/sound/use-sound";
import { useUi, type Point } from "@/shared/stores/ui-store";

export type HintStar = { id: number; x: number; y: number; level: number };

const CLICKS_TO_UNLOCK = 5;
const RESET_AFTER_MS = 1500;

/**
 * Easter egg: clicking the name 5 times quickly opens the secret room.
 * Clicks 1–4 pop growing hint stars; the 5th sends the letters flying.
 */
export function useNameClicks() {
  const [hints, setHints] = useState<HintStar[]>([]);
  /** true after the first click until the counter resets — touch screens use it to show the "×5" hint */
  const [armed, setArmed] = useState(false);
  const armTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const count = useRef(0);
  const lastAt = useRef(0);
  const nextId = useRef(0);
  const openSecretRoom = useUi((s) => s.openSecretRoom);

  const onClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const now = Date.now();
      if (now - lastAt.current > RESET_AFTER_MS) count.current = 0;
      lastAt.current = now;
      count.current += 1;

      clearTimeout(armTimer.current);
      if (count.current < CLICKS_TO_UNLOCK) {
        setArmed(true);
        armTimer.current = setTimeout(() => setArmed(false), RESET_AFTER_MS);
        const id = ++nextId.current;
        setHints((h) => [...h.slice(-4), { id, x: e.clientX, y: e.clientY, level: count.current }]);
        setTimeout(() => setHints((h) => h.filter((x) => x.id !== id)), 1500);
        return;
      }

      count.current = 0;
      setArmed(false);
      play("egg");
      track("secret_room_found");
      setHints([]);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return openSecretRoom();

      // Collect the centre of every letter so the stars can fly from them.
      const el = e.currentTarget;
      const letters = el.querySelectorAll<HTMLElement>("[data-letter]");
      const points: Point[] = [];
      if (letters.length) {
        letters.forEach((l) => {
          const r = l.getBoundingClientRect();
          points.push([r.left + r.width / 2, r.top + r.height / 2]);
        });
      } else {
        const r = el.getBoundingClientRect();
        for (let i = 0; i < 12; i++) {
          points.push([r.left + (r.width * (i + 0.5)) / 12, r.top + r.height * (0.25 + Math.random() * 0.5)]);
        }
      }
      openSecretRoom(points);
    },
    [openSecretRoom],
  );

  return { hints, armed, onClick };
}
