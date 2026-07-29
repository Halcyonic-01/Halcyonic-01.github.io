import { site } from "@/lib/site";
import { ArrowUpRight, DiscordIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { Monogram } from "./Nav";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-[var(--color-line)] py-20 md:py-28"
    >
      <div
        className="glow bottom-[-40%] left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 bg-accent-700/25"
        aria-hidden
      />

      <div className="container-page relative z-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent-300">
            Contact
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl md:text-5xl">
            Let&apos;s build something{" "}
            <span className="text-gradient">worth shipping</span>
          </h2>
          <p className="mt-5 text-sm leading-7 text-fg-muted md:text-base">
            I&apos;m open to internships, open-source collaboration and interesting problems.
            The fastest way to reach me is email — I read everything.
          </p>

          <a
            href={site.socials.email}
            className="group mt-8 inline-flex items-center gap-3 font-display text-lg text-fg transition-colors hover:text-accent-200 sm:text-2xl"
          >
            <MailIcon className="h-5 w-5 shrink-0 text-accent-300" />
            {site.email}
            <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

          <ul className="mt-8 flex items-center gap-3">
            <li>
              <FooterSocial href={site.socials.github} label="GitHub">
                <GitHubIcon className="h-[18px] w-[18px]" />
              </FooterSocial>
            </li>
            <li>
              <FooterSocial href={site.socials.linkedin} label="LinkedIn">
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </FooterSocial>
            </li>
            <li>
              <FooterSocial href={site.socials.discord} label="Discord">
                <DiscordIcon className="h-[18px] w-[18px]" />
              </FooterSocial>
            </li>
          </ul>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-[var(--color-line)] pt-8 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Monogram className="h-6 w-6" />
            <span className="text-sm text-fg-muted">{site.name}</span>
          </div>
          <p className="text-xs text-fg-subtle">
            © {new Date().getFullYear()} — Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterSocial({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-fg-muted transition-all hover:-translate-y-0.5 hover:border-[var(--color-line-strong)] hover:text-accent-200"
    >
      {children}
    </a>
  );
}
