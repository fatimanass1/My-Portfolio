"use client";

import { useEffect, useState, type RefObject } from "react";
import type { Point } from "@/shared/stores/ui-store";
import { CONST_VIEWBOX, FLIGHT_TARGETS } from "../data/constellation";

export type FlyingStar = { x: number; y: number; dx: number; dy: number; delay: number; extra: boolean };
export type Rect = { left: number; top: number; width: number; height: number };

type Phase = "measuring" | "flying" | "shown";

/**
 * The name → constellation transition:
 * 1. the room renders invisibly so we can measure where the constellation will be
 * 2. one star per letter flies (curved path) to its spot while the lines draw
 * 3. the room fades in with the constellation already in place → seamless
 */
export function useConstellationFlight(from: Point[] | null, target: RefObject<SVGSVGElement | null>) {
  const [phase, setPhase] = useState<Phase>(from ? "measuring" : "shown");
  const [stars, setStars] = useState<FlyingStar[]>([]);
  const [rect, setRect] = useState<Rect | null>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (!from) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const el = target.current;
        const r: Rect = el
          ? el.getBoundingClientRect()
          : { left: (window.innerWidth - 340) / 2, top: 80, width: 340, height: 162 };
        const kx = r.width / CONST_VIEWBOX.w;
        const ky = r.height / CONST_VIEWBOX.h;

        setRect({ left: r.left, top: r.top, width: r.width, height: r.height });
        setStars(
          from.map(([x, y], i) => {
            const extra = i >= FLIGHT_TARGETS.length;
            const [tx, ty] = extra ? [Math.random() * CONST_VIEWBOX.w, -60 + Math.random() * 120] : FLIGHT_TARGETS[i];
            return { x, y, dx: r.left + tx * kx - x, dy: r.top + ty * ky - y, delay: i * 0.05, extra };
          }),
        );
        setPhase("flying");
        timers.push(setTimeout(() => setGo(true), 50));
        timers.push(setTimeout(() => setPhase("shown"), 2500));
        timers.push(setTimeout(() => setStars([]), 3500));
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [from, target]);

  return { phase, stars, rect, go, viaFlight: Boolean(from) };
}
