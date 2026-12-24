import { featuredProjects } from "../data/projects";
import { AllProjects } from "./AllProjects";
import { FeaturedCard } from "./FeaturedCard";
import { Section, type SectionProps } from "./Section";

export const Projects = ({ isVisible }: SectionProps) => (
  <Section id="projects" isVisible={isVisible}>
    <h2>03. My Projects</h2>
    <div className="featured">
      <h3>Featured Projects</h3>
      <div className="featured__projects">
        {featuredProjects.map((project) => (
          <FeaturedCard key={project.title} project={project} />
        ))}
      </div>
    </div>
    <AllProjects />
  </Section>
);
