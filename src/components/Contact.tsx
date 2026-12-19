import { site } from "@/lib/site";
import {
  ArrowUpRight,
  DiscordIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";
import { Monogram } from "./Nav";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <footer id="contact" className="contact-section">
      <div className="container-page">
        <Reveal className="contact-main">
          <div>
            <p className="eyebrow">
              <span className="section-mark" aria-hidden /> Contact
            </p>
            <h2>
              Let&apos;s build
              <br />
              <span>something reliable.</span>
            </h2>
            <p>
              I&apos;m open to internships, open-source collaboration and
              interesting infrastructure problems.
            </p>
            <a className="button button-primary" href={site.socials.email}>
              <MailIcon /> Send me an email <ArrowUpRight />
            </a>
          </div>
          <div className="contact-details">
            <a href={site.socials.email} className="contact-email">
              {site.email} <ArrowUpRight />
            </a>
            <a href={site.socials.github} target="_blank" rel="noreferrer">
              <GitHubIcon /> GitHub <ArrowUpRight />
            </a>
            <a href={site.socials.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon /> LinkedIn <ArrowUpRight />
            </a>
            <a href={site.socials.discord} target="_blank" rel="noreferrer">
              <DiscordIcon /> Discord <ArrowUpRight />
            </a>
            <a href={site.resume}>
              Résumé <ArrowUpRight />
            </a>
          </div>
        </Reveal>
        <div className="footer-bottom">
          <a href="#top" className="brand">
            <Monogram /> {site.name}
          </a>
          <span>
            © {new Date().getFullYear()} · Built with Next.js &amp; Tailwind CSS
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
