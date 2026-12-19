import { openSource } from "@/lib/data";
import { site } from "@/lib/site";
import { ArrowUpRight, GitHubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function OpenSource() {
  return (
    <section id="open-source" className="site-section oss-section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Upstream contributions"
          title="Building in the open."
          description="Fixes and engineering work across CNCF projects and open-source codebases in use by research, transit and medical imaging communities."
        />
        <div className="oss-layout">
          <aside className="git-sidebar">
            <div className="git-sidebar-head">
              <GitHubIcon />
              <span>Halcyonic-01</span>
            </div>
            <p>Selected upstream work</p>
            <div className="git-repos">
              {openSource.map((item) => (
                <a
                  key={item.project}
                  href={`#contribution-${item.project.toLowerCase().replaceAll(" ", "-")}`}
                >
                  <span className="git-branch-icon" aria-hidden>
                    ⑂
                  </span>
                  {item.project}
                  <span aria-hidden>↓</span>
                </a>
              ))}
            </div>
            <a
              className="text-link"
              href={`${site.socials.github}?tab=overview`}
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile <ArrowUpRight />
            </a>
            <a
              className="text-link"
              href="https://github.com/search?q=author%3AHalcyonic-01+is%3Apr&type=pullrequests"
              target="_blank"
              rel="noreferrer"
            >
              All pull requests <ArrowUpRight />
            </a>
            <p className="git-note">PR status verified Dec 20, 2026.</p>
          </aside>
          <div className="contribution-timeline">
            {openSource.map((item, index) => (
              <Reveal
                as="article"
                key={item.project}
                className="contribution"
                delay={index > 0 ? 60 : 0}
              >
                <div className="timeline-node" aria-hidden>
                  <span />
                </div>
                <div
                  className="contribution-body"
                  id={`contribution-${item.project.toLowerCase().replaceAll(" ", "-")}`}
                >
                  <div className="contribution-heading">
                    <div>
                      <p className="micro">{item.org}</p>
                      <h3>{item.project}</h3>
                    </div>
                    <a
                      className="icon-link"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.project} repository`}
                    >
                      <ArrowUpRight />
                    </a>
                  </div>
                  <p className="contribution-summary">{item.summary}</p>
                  <div className="pr-list">
                    {item.pullRequests.map((pr) => (
                      <a
                        key={pr.href}
                        href={pr.href}
                        target="_blank"
                        rel="noreferrer"
                        className="pr-row"
                      >
                        <span
                          className={`pr-status ${pr.status === "Merged" ? "pr-merged" : "pr-open"}`}
                        >
                          <span aria-hidden>
                            {pr.status === "Merged" ? "⤫" : "⑂"}
                          </span>{" "}
                          {pr.status}
                        </span>
                        <span className="pr-title">
                          #{pr.number} {pr.title}
                        </span>
                        <span className="pr-date">{pr.date}</span>
                        <ArrowUpRight />
                      </a>
                    ))}
                  </div>
                  <details className="contribution-details">
                    <summary>
                      Engineering notes{" "}
                      <span aria-hidden className="details-plus" />
                    </summary>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="tech-list">
                      {item.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </details>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
