import type { Project } from "../data/projects";

export type SortOrder = "newest" | "oldest";

export const filterProjects = (
  projects: Project[],
  javascript: string,
  css: string
) =>
  projects.filter(
    (project) =>
      (javascript === "all" ||
        project.javascript.toLowerCase().includes(javascript)) &&
      (css === "all" || project.css.toLowerCase() === css)
  );

export const sortProjects = (projects: Project[], order: SortOrder) =>
  projects.toSorted((a, b) =>
    order === "newest"
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date)
  );
