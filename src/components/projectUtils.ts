import type { Project } from "../data/projects";

export type SortOrder = "newest" | "oldest";

// "React" also matches "React Native"
const usesTechnology = (project: Project, technology: string) =>
  project.technologies.some(
    (name) => name === technology || name.startsWith(`${technology} `)
  );

export const filterProjects = (projects: Project[], technology?: string) =>
  technology
    ? projects.filter((project) => usesTechnology(project, technology))
    : projects;

// Technologies used by several projects, the most used first
export const getFilters = (projects: Project[]) =>
  [...new Set(projects.flatMap((project) => project.technologies))]
    .map((technology) => ({
      technology,
      count: filterProjects(projects, technology).length,
    }))
    .filter(({ count }) => count > 1)
    .sort((a, b) => b.count - a.count);

export const sortProjects = (projects: Project[], order: SortOrder) =>
  projects.toSorted((a, b) =>
    order === "newest"
      ? b.updated.localeCompare(a.updated)
      : a.updated.localeCompare(b.updated)
  );
