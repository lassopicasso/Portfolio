import { useState } from "react";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import {
  filterProjects,
  getFilters,
  sortProjects,
  type SortOrder,
} from "./projectUtils";

const FILTERS = [
  { label: "All", technology: undefined, count: projects.length },
  ...getFilters(projects).map((filter) => ({
    ...filter,
    label: filter.technology,
  })),
];

export const AllProjects = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [selectedTechnology, setSelectedTechnology] = useState<string>();

  const isNewestFirst = sortOrder === "newest";
  const visibleProjects = sortProjects(
    filterProjects(projects, selectedTechnology),
    sortOrder
  );

  return (
    <div className="all-projects">
      <h3>All Projects</h3>
      <div className="all-projects__controls">
        <div
          className="all-projects__filters"
          role="group"
          aria-label="Filter projects by technology"
        >
          {FILTERS.map(({ label, technology, count }) => (
            <button
              key={label}
              className={`all-projects__filter ${
                technology === selectedTechnology
                  ? "all-projects__filter--active"
                  : ""
              }`}
              aria-pressed={technology === selectedTechnology}
              onClick={() => setSelectedTechnology(technology)}
            >
              {label}
              <span className="all-projects__count">{count}</span>
            </button>
          ))}
        </div>
        <button
          className="all-projects__sort"
          onClick={() => setSortOrder(isNewestFirst ? "oldest" : "newest")}
        >
          <i
            className={`fas ${
              isNewestFirst ? "fa-sort-amount-down" : "fa-sort-amount-up"
            }`}
          />
          {isNewestFirst ? "Newest first" : "Oldest first"}
        </button>
      </div>
      {/* The key restarts the fade when the filter or order changes */}
      <div
        key={`${selectedTechnology}-${sortOrder}`}
        className="all-projects__wrapper"
      >
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};
