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

const GROUPS = [
  { category: "hobby", title: "Hobby" },
  { category: "study", title: "From My Studies" },
] as const;

export const PersonalProjects = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [selectedTechnology, setSelectedTechnology] = useState<string>();

  const isNewestFirst = sortOrder === "newest";
  const visibleProjects = sortProjects(
    filterProjects(projects, selectedTechnology),
    sortOrder
  );
  const visibleGroups = GROUPS.map((group) => ({
    ...group,
    projects: visibleProjects.filter(
      ({ category }) => category === group.category
    ),
  })).filter((group) => group.projects.length > 0);

  return (
    <div>
      <h3>Personal Projects</h3>
      <p className="projects__intro">
        Things I've built in my spare time and during my front-end studies.
      </p>
      <div className="personal__controls">
        <div
          className="personal__filters"
          role="group"
          aria-label="Filter projects by technology"
        >
          {FILTERS.map(({ label, technology, count }) => (
            <button
              key={label}
              className={`personal__filter ${
                technology === selectedTechnology
                  ? "personal__filter--active"
                  : ""
              }`}
              aria-pressed={technology === selectedTechnology}
              onClick={() => setSelectedTechnology(technology)}
            >
              {label}
              <span className="personal__count">{count}</span>
            </button>
          ))}
        </div>
        <button
          className="personal__sort"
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
        className="personal__groups"
      >
        {visibleGroups.map((group) => (
          <div key={group.category}>
            <h4>{group.title}</h4>
            <div className="personal__wrapper">
              {group.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
