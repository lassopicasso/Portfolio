import { workProjects } from "../data/workProjects";
import { PersonalProjects } from "./PersonalProjects";
import { Section, type SectionProps } from "./Section";
import { WorkCard } from "./WorkCard";

export const Projects = ({ isVisible }: SectionProps) => (
  <Section id="projects" isVisible={isVisible}>
    <h2>03. My Projects</h2>
    <h3>At Work</h3>
    <p className="projects__intro">
      Public services I've helped build at Digdir. The code is open source.
    </p>
    {workProjects.map((project) => (
      <WorkCard key={project.title} project={project} />
    ))}
    <PersonalProjects />
  </Section>
);
