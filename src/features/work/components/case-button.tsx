"use client";

import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics/track";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";
import { preloadCaseStudy } from "./case-study-root";

export function CaseButton({ slug, label }: { slug: string; label: string }) {
  const openCase = useUi((s) => s.openCase);
  return (
    <button
      type="button"
      className="btn btn-case"
      onPointerEnter={preloadCaseStudy}
      onFocus={preloadCaseStudy}
      onClick={() => {
        play("whoosh");
        track("case_open", { project: slug });
        openCase(slug);
      }}
    >
      {label}
      <ArrowRight className="flip" size={18} aria-hidden />
    </button>
  );
}
