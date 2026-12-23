"use client";

import { ArrowRight } from "lucide-react";
import type { MouseEvent } from "react";
import { track } from "@/lib/analytics/track";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";
import type { ProjectSlug } from "../data/slugs";
import { preloadCaseStudy } from "./case-study-root";

/**
 * A real link to the project's page (search engines, "open in a new tab"), but a normal click opens the case study
 * over the home page instead of leaving it.
 */
export function CaseButton({ slug, href, label }: { slug: ProjectSlug; href: string; label: string }) {
  const openCase = useUi((s) => s.openCase);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab / window: let the browser do it
    e.preventDefault();
    play("whoosh");
    track("case_open", { project: slug });
    openCase(slug);
  };

  return (
    <a
      className="btn btn-case"
      href={href}
      onPointerEnter={preloadCaseStudy}
      onFocus={preloadCaseStudy}
      onClick={onClick}
    >
      {label}
      <ArrowRight className="flip" size={18} aria-hidden />
    </a>
  );
}
