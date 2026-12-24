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

export const HobbyProjects = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [selectedTechnology, setSelectedTechnology] = useState<string>();

  const isNewestFirst = sortOrder === "newest";
  const visibleProjects = sortProjects(
    filterProjects(projects, selectedTechnology),
    sortOrder
  );

  return (
    <div>
      <h3>Hobby Projects</h3>
      <p className="projects__intro">
        Things I've built on my own, and projects from my front-end studies.
      </p>
      <div className="hobby__controls">
        <div
          className="hobby__filters"
          role="group"
          aria-label="Filter projects by technology"
        >
          {FILTERS.map(({ label, technology, count }) => (
            <button
              key={label}
              className={`hobby__filter ${
                technology === selectedTechnology
                  ? "hobby__filter--active"
                  : ""
              }`}
              aria-pressed={technology === selectedTechnology}
              onClick={() => setSelectedTechnology(technology)}
            >
              {label}
              <span className="hobby__count">{count}</span>
            </button>
          ))}
        </div>
        <button
          className="hobby__sort"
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
        className="hobby__wrapper"
      >
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};
