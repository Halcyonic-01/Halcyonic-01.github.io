import type { Metadata } from "next";
import Link from "next/link";
import {
  achievements,
  education,
  openSource,
  projects,
  skills,
} from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, software engineer and open-source contributor.`,
  alternates: { canonical: "/resume/" },
};

export default function Resume() {
  return (
    <main id="top" className="resume-page">
      <div className="container-page resume-content">
        <Link href="/" className="text-link resume-back">
          ← Back to the Control Plane
        </Link>
        <header>
          <p className="eyebrow">Résumé summary</p>
          <h1>{site.name}</h1>
          <p>Software engineer · Open-source contributor · {site.location}</p>
          <div className="resume-links">
            <a href={site.socials.email}>{site.email}</a>
            <a href={site.socials.github}>GitHub</a>
            <a href={site.socials.linkedin}>LinkedIn</a>
          </div>
        </header>
        <section>
          <h2>Education</h2>
          <h3>{education.school}</h3>
          <p>
            {education.degree} · {education.period}
          </p>
        </section>
        <section>
          <h2>Projects</h2>
          {projects.map((project) => (
            <article key={project.title}>
              <h3>
                <a href={project.repo}>{project.title} ↗</a>
              </h3>
              <p>{project.description}</p>
              <p className="resume-tech">{project.stack.join(" · ")}</p>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
        <section>
          <h2>Open source</h2>
          {openSource.map((item) => (
            <article key={item.project}>
              <h3>
                {item.project} · {item.org}
              </h3>
              <p>{item.summary}</p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <p>
                {item.pullRequests.map((pr) => (
                  <a className="resume-pr" href={pr.href} key={pr.href}>
                    #{pr.number} ({pr.status}) ↗
                  </a>
                ))}
              </p>
            </article>
          ))}
        </section>
        <section>
          <h2>Skills</h2>
          {skills.map((group) => (
            <p key={group.group}>
              <strong>{group.group}</strong> — {group.items.join(", ")}
            </p>
          ))}
        </section>
        <section>
          <h2>Achievements</h2>
          {achievements.map((item) => (
            <p key={item.event}>
              <strong>
                {item.place} · {item.event}
              </strong>{" "}
              · {item.host} · {item.date}
            </p>
          ))}
        </section>
      </div>
    </main>
  );
}
