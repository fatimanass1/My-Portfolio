"use client";

import { useEffect, useRef, useState } from "react";
import { play } from "@/shared/sound/use-sound";

export type Burst = {
  id: number;
  x: number;
  y: number;
  colors: [string, string, string];
  sparks: { angle: number; size: number; color: string; delay: number; reach: "" | "m" | "f" }[];
};

const COLORS = ["#BEE27C", "#C9B3F5", "#F7B99A", "#F4A6C0", "#8FD3F4"];
const REACH = ["", "m", "f"] as const;
const IGNORE = "a,button,input,label,textarea,select,[role=dialog],[data-no-burst]";
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]!;

/** Plays a click sound everywhere, and a little firework where the page (not a control) is clicked. */
export function useClickBursts() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      play("click");
      const target = e.target as Element | null;
      if (!target || target.closest(IGNORE)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const id = ++nextId.current;
      const burst: Burst = {
        id,
        x: e.clientX,
        y: e.clientY,
        colors: [pick(), pick(), pick()],
        sparks: Array.from({ length: 9 }, (_, i) => ({
          angle: -165 + Math.random() * 150,
          size: 4 + Math.random() * 4,
          color: COLORS[i % COLORS.length]!,
          delay: Math.random() * 0.18,
          reach: REACH[i % 3]!,
        })),
      };
      setBursts((b) => [...b.slice(-5), burst]);
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1500);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return bursts;
}
