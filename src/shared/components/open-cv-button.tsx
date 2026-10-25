"use client";

import type { ReactNode } from "react";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";

/** Any button that opens the CV viewer (the viewer itself lives in features/cv-viewer). */
export function OpenCvButton({ className, children }: { className?: string; children: ReactNode }) {
  const openCv = useUi((s) => s.openCv);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        play("whoosh");
        openCv();
      }}
    >
      {children}
    </button>
  );
}
