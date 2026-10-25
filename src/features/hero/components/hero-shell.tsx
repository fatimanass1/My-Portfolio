"use client";

import { useCallback, useRef, type ReactNode } from "react";
import { usePointerVars } from "@/shared/hooks/use-pointer-vars";
import s from "./hero.module.css";

/**
 * The hero <section>. Feeds the pointer position into CSS variables
 * (parallax, cursor glow, 3D tilt, name "ink" reveal) without re-rendering React.
 */
export function HeroShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  const compute = useCallback(
    ({ x, y, px, py, el }: { x: number; y: number; px: number; py: number; el: HTMLElement }) => {
      el.dataset.active = "";
      const name = el.querySelector<HTMLElement>("[data-name]");
      const nr = name?.getBoundingClientRect();
      const hr = el.getBoundingClientRect();
      const cx = hr.left + px;
      const cy = hr.top + py;
      return {
        "--fx": x.toFixed(3),
        "--fy": y.toFixed(3),
        "--gx": `${px.toFixed(0)}px`,
        "--gy": `${py.toFixed(0)}px`,
        "--nx": nr ? ((cx - nr.left) / nr.width).toFixed(3) : 0.5,
        "--ny": nr ? ((cy - nr.top) / nr.height).toFixed(3) : 0.5,
      };
    },
    [],
  );

  const onLeave = useCallback((el: HTMLElement) => {
    delete el.dataset.active;
    return { "--fx": 0.5, "--fy": 0.5 };
  }, []);

  usePointerVars(ref, compute, onLeave);

  return (
    <section id="top" ref={ref} className={s.hero} data-loop-zone>
      {children}
    </section>
  );
}
