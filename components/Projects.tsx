import { getProjectSlides } from "@/data/images";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";
import Section from "./Section";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <Section id="projects" title="Projects" tone="muted" wide>
      <div className="project-list">
        {projects.map((p, i) => (
          <Reveal key={p.id} className="project-reveal">
            <ProjectCard project={p} index={i} slides={getProjectSlides(p)} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
