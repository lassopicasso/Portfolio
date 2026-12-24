import type { WorkProject } from "../data/workProjects";
import { Tags } from "./Tags";

export const WorkCard = ({ project }: { project: WorkProject }) => (
  <article className="work__project">
    <img className="work__image" src={project.image} alt="" />
    <div className="work__description">
      <div>
        <h4>{project.title}</h4>
        <div className="work__period">
          {project.period} · {project.team}
        </div>
      </div>
      <p>{project.text}</p>
      <ul className="work__contributions">
        {project.contributions.map((contribution) => (
          <li key={contribution}>{contribution}</li>
        ))}
      </ul>
      <Tags names={project.technologies} />
      <div className="work__links">
        {project.links.map(({ label, url }) => (
          <a key={label} href={url}>
            {label}
          </a>
        ))}
      </div>
    </div>
  </article>
);
