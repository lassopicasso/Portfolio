import type { Project } from "../data/projects";

export type SortOrder = "newest" | "oldest";

// "React" also matches "React Native"
const usesTechnology = (project: Project, technology: string) =>
  project.technologies.some(
    (name) => name === technology || name.startsWith(`${technology} `)
  );

export const filterProjects = (projects: Project[], filters: string[]) =>
  projects.filter((project) =>
    filters.every(
      (filter) => filter === "all" || usesTechnology(project, filter)
    )
  );

export const sortProjects = (projects: Project[], order: SortOrder) =>
  projects.toSorted((a, b) =>
    order === "newest"
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date)
  );
