import type { CSSProperties } from "react";

type OrbProps = {
  color: string;
  size: number | [number, number];
  /** intensity before the theme multiplier (--orbk) */
  opacity: number;
  className?: string;
  style?: CSSProperties;
};

/** Soft ambient glow (decorative). */
export function Orb({ color, size, opacity, className, style }: OrbProps) {
  const [w, h] = Array.isArray(size) ? size : [size, size];
  return (
    <div
      aria-hidden
      className={className ? `orb ${className}` : "orb"}
      style={
        {
          "--c": color,
          width: w,
          height: h,
          opacity: `calc(${opacity} * var(--orbk))`,
          ...style,
        } as CSSProperties
      }
    />
  );
}
