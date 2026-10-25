import type { ReactNode } from "react";

/** Small mono label above section titles, e.g. "01 / About". */
export function SectionLabel({ children, color = "var(--accent-ink)" }: { children: ReactNode; color?: string }) {
  return (
    <span className="mono text-[13px]" style={{ color }}>
      {children}
    </span>
  );
}
