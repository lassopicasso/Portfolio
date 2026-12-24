import type { FeaturedProject } from "../data/projects";
import { Tags } from "./Tags";

export const FeaturedCard = ({ project }: { project: FeaturedProject }) => (
  <article className="featured__project">
    <a className="featured__image" href={project.url}>
      <img src={project.image} alt={`Screenshot of ${project.title}`} />
    </a>
    <div className="featured__description">
      <h3>{project.title}</h3>
      <p>{project.text}</p>
      <Tags names={project.technologies} />
      <div className="featured__links">
        <a href={project.url}>Website</a>
        {project.github && <a href={project.github}>GitHub</a>}
      </div>
    </div>
  </article>
);
