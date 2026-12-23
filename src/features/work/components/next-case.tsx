import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import type { Project } from "../data/projects";
import s from "./case-study.module.css";

/** Inside of the big "Next project" card: a button in the overlay, a link on the project's own page. */
export function NextCase({ project }: { project: Project }) {
  const t = useTranslations("work");
  return (
    <>
      <span className="flex flex-col gap-2">
        <span className="mono text-[13px] text-muted2">{t("case.next")}</span>
        <span className={cn(s.nextTitle, "disp")}>{t(`projects.${project.slug}.title`)}</span>
      </span>
      <ArrowRight className={s.arrow} size={56} strokeWidth={1.6} aria-hidden />
    </>
  );
}
