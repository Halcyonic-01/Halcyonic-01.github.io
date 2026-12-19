import { site } from "@/lib/site";
import { ArrowUpRight, DiscordIcon, GitHubIcon, LinkedInIcon } from "./icons";
import { Topology } from "./Topology";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container-page hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="crosshair" aria-hidden>
              ✳
            </span>{" "}
            THE CONTROL PLANE <span className="eyebrow-rule" />
          </p>
          <div className="identity">
            <span className="identity-marker" /> <strong>{site.name}</strong>{" "}
            <span className="identity-separator">/</span> Software engineer
          </div>
          <h1>
            <span className="hero-word">Build.</span>{" "}
            <span className="hero-word">Ship.</span>{" "}
            <span className="hero-operate">Operate.</span>
          </h1>
          <p className="hero-intro">
            I&apos;m Kushagra, a software engineer and open-source contributor
            exploring{" "}
            <strong>
              DevOps, cloud-native infrastructure and platform engineering.
            </strong>
          </p>
          <p className="hero-detail">
            Third-year Information Science student in Bengaluru. I care about
            the systems behind the software, from deployment to reliability.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowUpRight />
            </a>
            <a className="button button-outline" href="#playground">
              Try the cluster <span aria-hidden>→</span>
            </a>
          </div>
          <div className="hero-socials">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={site.socials.discord}
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
            >
              <DiscordIcon />
            </a>
            <span className="social-divider" />
            <a href={site.socials.email}>
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </div>
        <Topology />
      </div>
      <div className="container-page hero-bottom">
        <a href="#about" className="scroll-link">
          <span className="scroll-indicator">↓</span> Scroll to explore
        </a>
        <div className="hero-focus">
          <span>Kubernetes</span>
          <span>Infrastructure as Code</span>
          <span>Open Source</span>
        </div>
        <span className="hero-location">Bengaluru, India</span>
      </div>
    </section>
  );
}
