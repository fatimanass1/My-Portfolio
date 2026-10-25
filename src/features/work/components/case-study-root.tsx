"use client";

import dynamic from "next/dynamic";
import { useUi } from "@/shared/stores/ui-store";
import { getProject } from "../data/projects";
import { useCaseUrl } from "../hooks/use-case-url";

const load = () => import("./case-study");

/** Warm up the case-study code when the visitor hovers a "Read case study" button. */
export const preloadCaseStudy = () => void load();

const CaseStudy = dynamic(load, { ssr: false });

/** Mounted once on the page; renders the case study only when one is open. */
export function CaseStudyRoot() {
  useCaseUrl();
  const project = getProject(useUi((s) => s.caseSlug));
  return project ? <CaseStudy project={project} /> : null;
}
