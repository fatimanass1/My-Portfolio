"use client";

import { ArrowLeft, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";
import { nextProject, type Project } from "../data/projects";
import { CaseCounter } from "./case-counter";
import { CaseStudyArticle } from "./case-study-article";
import s from "./case-study.module.css";
import { NextCase } from "./next-case";

/** Full-screen case study opened from the home page. Loaded on demand (code-split). */
export default function CaseStudy({ project }: { project: Project }) {
  const t = useTranslations("work");
  const common = useTranslations("common");
  const closeCase = useUi((st) => st.closeCase);
  const openCase = useUi((st) => st.openCase);
  const scroller = useRef<HTMLDivElement>(null);
  const next = nextProject(project);

  useOverlay(true, closeCase, scroller);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  return (
    <div
      ref={scroller}
      tabIndex={-1}
      className={cn(s.case, "outline-none")}
      role="dialog"
      aria-modal="true"
      aria-label={t(`projects.${project.slug}.title`)}
    >
      <div className={s.top}>
        <button type="button" className={s.x} onClick={closeCase}>
          <ArrowLeft className="flip" size={18} aria-hidden />
          {t("case.back")}
        </button>
        <CaseCounter project={project} />
        <button type="button" className={cn(s.x, s.xRound)} onClick={closeCase} aria-label={common("close")}>
          <X size={18} aria-hidden />
        </button>
      </div>

      <div className={s.body} key={project.slug}>
        <CaseStudyArticle project={project} animated />
        <button
          type="button"
          className={s.next}
          onClick={() => {
            play("whoosh");
            openCase(next.slug);
          }}
        >
          <NextCase project={next} />
        </button>
      </div>
    </div>
  );
}
