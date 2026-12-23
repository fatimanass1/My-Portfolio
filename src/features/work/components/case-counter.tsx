import { projects, type Project } from "../data/projects";

const num = (i: number) => String(i).padStart(2, "0");

/** "03 / 06" */
export function CaseCounter({ project }: { project: Project }) {
  return (
    <span className="mono text-[13px] text-muted2" dir="ltr">
      {num(projects.indexOf(project) + 1)} / {num(projects.length)}
    </span>
  );
}
