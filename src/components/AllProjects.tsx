import { useState } from "react";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { filterProjects, sortProjects, type SortOrder } from "./projectUtils";

const SORT_ORDERS: { order: SortOrder; label: string }[] = [
  { order: "newest", label: "Newest" },
  { order: "oldest", label: "Oldest" },
];

export const AllProjects = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [javascript, setJavascript] = useState("all");
  const [css, setCss] = useState("all");

  const visibleProjects = sortProjects(
    filterProjects(projects, [javascript, css]),
    sortOrder
  );

  return (
    <div className="all-projects">
      <h3>All Projects</h3>
      <div className="all-projects__button">
        <div>
          <h4>Sort</h4>
          <div className="sort-btns">
            {SORT_ORDERS.map(({ order, label }) => (
              <button
                key={order}
                className={`all-projects__sort-btn ${
                  order === sortOrder ? "all-projects__sort-btn--active" : ""
                }`}
                onClick={() => setSortOrder(order)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4>Filter</h4>
          <div className="project-types">
            <div>
              <select
                aria-label="Filter by JavaScript"
                value={javascript}
                onChange={(event) => setJavascript(event.target.value)}
              >
                <option value="all">JavaScript</option>
                <option value="JavaScript">Vanilla</option>
                <option value="React">React</option>
              </select>
            </div>
            <div>
              <select
                aria-label="Filter by CSS"
                value={css}
                onChange={(event) => setCss(event.target.value)}
              >
                <option value="all">CSS</option>
                <option value="CSS">Vanilla</option>
                <option value="Sass">Scss</option>
                <option value="Bootstrap">Bootstrap</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div className="all-projects__wrapper">
        {visibleProjects.length === 0 && (
          <div>Sorry, no projects here atm. :)</div>
        )}
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
};
