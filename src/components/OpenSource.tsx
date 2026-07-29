import { openSource } from "@/lib/data";
import { ArrowUpRight, iconMap } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function OpenSource() {
  return (
    <section id="open-source" className="relative scroll-mt-24 py-20 md:py-28">
      <div
        className="glow left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 bg-accent-700/15"
        aria-hidden
      />
      <div className="container-page relative z-10">
        <SectionHeading
          eyebrow="Contributions"
          title="Open Source"
          description="Merged fixes in production codebases used by researchers, transit agencies and hospitals."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {openSource.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal
                key={item.project}
                delay={i * 90}
                as="article"
                className={`group glass relative overflow-hidden rounded-[var(--radius-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)] md:p-7 ${
                  i === openSource.length - 1 && openSource.length % 2 === 1
                    ? "sm:col-span-2"
                    : ""
                }`}
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl transition-opacity duration-500 group-hover:bg-accent-400/30"
                  aria-hidden
                />

                <div className="relative flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-line)] bg-accent-600/10 text-accent-200">
                    <Icon className="h-6 w-6" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-fg">{item.project}</h3>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-accent-300/80">
                      {item.org}
                    </p>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.project} on GitHub`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-fg-subtle transition-colors hover:border-[var(--color-line-strong)] hover:text-fg"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="relative mt-5 text-sm leading-6 text-fg">{item.summary}</p>

                <ul className="relative mt-4 space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 40)}
                      className="flex gap-3 text-[13px] leading-6 text-fg-muted"
                    >
                      <span
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-400"
                        aria-hidden
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--color-line)] px-3 py-1 text-[11px] text-fg-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
