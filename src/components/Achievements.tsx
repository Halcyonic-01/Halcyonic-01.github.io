import { achievements, education } from "@/lib/data";
import { TrophyIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="container-page relative z-10">
        <SectionHeading
          eyebrow="Hackathons"
          title="Achievements"
          description="Three podium finishes across 255 competing teams in 2025."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.map((item, i) => (
            <Reveal
              key={item.event}
              delay={i * 90}
              as="li"
              className="glass group flex h-full flex-col rounded-[var(--radius-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-semibold text-gradient">
                  {item.place}
                </span>
                <TrophyIcon className="h-5 w-5 text-accent-300/70" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-fg">{item.event}</h3>
              <p className="mt-1 text-xs text-fg-subtle">{item.host}</p>
              <p className="mt-3 flex-1 text-[13px] leading-6 text-fg-muted">{item.detail}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-accent-300/70">
                {item.date}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120}>
          <div className="glass mt-6 flex flex-col gap-2 rounded-[var(--radius-card)] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-accent-300">Education</p>
              <h3 className="mt-2 text-base font-semibold text-fg">{education.school}</h3>
              <p className="mt-1 text-sm text-fg-muted">{education.degree}</p>
            </div>
            <div className="text-sm text-fg-muted sm:text-right">
              <p>{education.period}</p>
              <p className="text-fg-subtle">{education.location}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
