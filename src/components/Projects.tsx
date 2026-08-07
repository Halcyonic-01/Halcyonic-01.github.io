import { projects } from "@/lib/data";
import { ArrowUpRight, GitHubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-20 md:py-28">
      <div
        className="glow left-[-8%] top-[10%] h-[34rem] w-[34rem] bg-accent-700/20"
        aria-hidden
      />
      <div className="container-page relative z-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="Things I built end to end — from statistical drift detection for LLMs to an IDE that runs Node.js in the browser."
        />

        <div className="mt-12 space-y-6 md:mt-16">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 90}
              as="article"
              className="group glass relative overflow-hidden rounded-[var(--radius-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)] md:p-9"
            >
              <div
                className={`pointer-events-none absolute -top-24 h-56 w-56 rounded-full bg-accent-500/20 blur-3xl transition-colors duration-500 group-hover:bg-accent-400/30 ${
                  i % 2 === 0 ? "-left-16" : "-right-16"
                }`}
                aria-hidden
              />

              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent-300">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                    {/* Whole-card affordance: the stretched link makes the entire
                        article clickable while keeping one accessible name. */}
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 after:content-[''] hover:text-accent-200"
                    >
                      {project.title}
                    </a>
                  </h3>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2 text-xs font-medium text-fg-muted transition-colors group-hover:border-[var(--color-line-strong)] group-hover:text-fg">
                  <GitHubIcon className="h-4 w-4" />
                  View on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="relative mt-7 grid gap-7 lg:grid-cols-2 lg:gap-10">
                <p className="text-sm leading-7 text-fg">{project.description}</p>

                <ul className="space-y-3">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight.slice(0, 40)}
                      className="flex gap-3 text-[13px] leading-6 text-fg-muted"
                    >
                      <span
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-400"
                        aria-hidden
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="relative mt-8 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--color-line)] px-3 py-1 text-[11px] text-fg-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
