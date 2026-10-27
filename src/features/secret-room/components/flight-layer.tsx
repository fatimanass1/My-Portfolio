import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { KEY_PATH, KEY_TRANSFORM } from "../data/constellation";
import type { FlyingStar, Rect } from "../hooks/use-constellation-flight";
import s from "./secret-room.module.css";

/**
 * Stars flying from the name's letters to the constellation.
 * X and Y move with different easings → each star follows a soft curve.
 */
export function FlightLayer({ stars, rect, go }: { stars: FlyingStar[]; rect: Rect | null; go: boolean }) {
  if (!stars.length) return null;

  return (
    <div className={cn(s.flyLayer, go && s.go)} aria-hidden>
      <div className={s.flyBg} />
      {rect && (
        <svg
          className={s.flySvg}
          viewBox="0 0 420 200"
          style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
        >
          <g transform={KEY_TRANSFORM}>
            <path
              className={s.flyLine}
              pathLength={1}
              d={KEY_PATH}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 0 6px var(--accent))" }}
            />
          </g>
        </svg>
      )}
      {stars.map((f, i) => {
        const d = `${f.delay.toFixed(2)}s`;
        return (
          <span
            key={i}
            className={s.fly}
            style={{ left: f.x, top: f.y, transitionDelay: d, transform: `translateX(${go ? f.dx : 0}px)` }}
          >
            <span className={s.flyY} style={{ transitionDelay: d, transform: `translateY(${go ? f.dy : 0}px)` }}>
              <span
                className={cn(s.core, f.extra && s.extra)}
                style={{ animationDelay: `${d}, ${(f.delay + 1.15).toFixed(2)}s` } as CSSProperties}
              />
            </span>
          </span>
        );
      })}
    </div>
  );
}
