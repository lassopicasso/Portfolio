import type { Project } from "../data/projects";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("no-NO", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export const ProjectCard = ({ project }: { project: Project }) => (
  <div className="project">
    <a
      className="project__link"
      href={project.url}
      aria-label={project.title}
      style={{ backgroundImage: `url("${project.image}")` }}
    />
    <div className="project__text">
      <div className="project__text--header">
        <h3>{project.title}</h3>
        <span className="project__date">{formatDate(project.date)}</span>
      </div>
      <div>
        JS: {project.javascript} - CSS: {project.css}
      </div>
      <div className="project__links">
        <a href={project.url}>Website</a>{" "}
        {project.github && <a href={project.github}>{project.githubName}</a>}
      </div>
    </div>
  </div>
);
