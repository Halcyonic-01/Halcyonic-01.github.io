import { projects } from "@/lib/data";
import { ArrowUpRight, GitHubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

import { DeploymentDiagram } from "./DeploymentDiagram";

export function Projects() {
  return (
    <section id="work" className="site-section projects-section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected deployments"
          title="Systems I’ve built."
          description="Explore the architecture, trade-offs and engineering behind my projects."
        />
        <div className="project-list">
          {projects.map((project) => {
            const [name, subtitle] = project.title.split(" — ");
            return (
              <Reveal as="article" key={project.title} className="deployment">
                <div className="deployment-main">
                  <div className="deployment-info">
                    <p className="micro">{project.eyebrow}</p>
                    <h3>
                      {name}
                      {subtitle && <span>{subtitle}</span>}
                    </h3>
                    <p>{project.description}</p>
                    <div className="tech-list">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <GitHubIcon /> Repository <ArrowUpRight />
                    </a>
                  </div>
                  <DeploymentDiagram architecture={project.architecture} />
                </div>
                <details className="case-study">
                  <summary>
                    Engineering details{" "}
                    <span aria-hidden className="details-plus" />
                  </summary>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </details>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
