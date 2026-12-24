import type { FeaturedProject } from "../data/projects";

export const FeaturedCard = ({ project }: { project: FeaturedProject }) => (
  <div className="featured__project">
    <div className="featured__image-wrapper">
      <div
        className="featured__image"
        style={{ backgroundImage: `url("${project.image}")` }}
      >
        <a href={project.url} aria-label={project.title} />
      </div>
    </div>
    <div className="featured__description">
      <div>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
      </div>
      <div className="featured__tools">
        <div className="featured__links">
          <a href={project.url}>Website</a>
          {project.github && <a href={project.github}>{project.githubName}</a>}
        </div>
        <div>
          Built with {project.javascript} and {project.css}
        </div>
      </div>
    </div>
  </div>
);
