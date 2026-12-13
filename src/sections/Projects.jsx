import Section from "../components/Section.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/portfolio.js";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects with purpose.">
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}