"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { usePointerVars } from "@/shared/hooks/use-pointer-vars";
import s from "./work.module.css";

const compute = ({ x, y }: { x: number; y: number }) => ({ "--x": x.toFixed(3), "--y": y.toFixed(3) });
const reset = () => ({ "--x": 0.5, "--y": 0.5 });

/** Project card that tilts toward the cursor with a moving glare (desktop only). */
export function CardTilt({ style, children }: { style: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  usePointerVars(ref, compute, reset);
  return (
    <article ref={ref} className={s.card} style={style}>
      {children}
    </article>
  );
}
