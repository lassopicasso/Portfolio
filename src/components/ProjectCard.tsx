import type { Project } from "../data/projects";
import { Tags } from "./Tags";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export const ProjectCard = ({ project }: { project: Project }) => (
  <article className="project">
    <a className="project__image" href={project.url ?? project.github}>
      <img src={project.image} alt={`Screenshot of ${project.title}`} />
    </a>
    <div className="project__text">
      <div className="project__header">
        <h5>{project.title}</h5>
        <span className="project__date">
          Updated {formatDate(project.updated)}
        </span>
      </div>
      <p>{project.text}</p>
      <Tags names={project.technologies} />
      <div className="project__links">
        {project.url && <a href={project.url}>Website</a>}
        {project.github && <a href={project.github}>GitHub</a>}
      </div>
    </div>
  </article>
);
