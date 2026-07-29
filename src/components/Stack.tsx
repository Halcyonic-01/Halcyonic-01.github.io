import { skills } from "@/lib/data";
import { Monogram } from "./Nav";
import { Reveal } from "./Reveal";

export function Stack() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <div className="container-page relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xl leading-relaxed sm:text-2xl md:text-3xl md:leading-[1.45]">
            I&apos;m currently looking to join a{" "}
            <span className="text-gradient">cross-functional team</span> that values shipping
            carefully — where correctness, accessibility and the person on the other end of
            the screen actually matter.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-5">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 100} className="w-full">
              <ul className="flex flex-wrap items-center justify-center gap-2.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="glass inline-flex items-center rounded-full px-4 py-2 text-xs font-medium text-fg-muted transition-colors hover:text-fg sm:text-sm">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Orb />
      </div>
    </section>
  );
}

/** The glowing monogram with its dashed orbital rings, straight from the design. */
function Orb() {
  return (
    <div className="relative mx-auto mt-20 flex h-64 w-full max-w-3xl items-center justify-center md:mt-28 md:h-80">
      <div
        className="animate-pulse-glow absolute h-56 w-56 rounded-full bg-accent-500/45 blur-[70px] md:h-72 md:w-72"
        aria-hidden
      />

      {/* Orbit rings — flattened circles, tilted, slowly rotating */}
      <div
        aria-hidden
        className="animate-spin-slow absolute h-[22rem] w-[22rem] rounded-full border border-dashed border-[var(--color-line-strong)] md:h-[34rem] md:w-[34rem]"
        style={{ transform: "rotateX(72deg)" }}
      />
      <div
        aria-hidden
        className="animate-spin-slower absolute h-[17rem] w-[17rem] rounded-full border border-dashed border-[var(--color-line)] md:h-[26rem] md:w-[26rem]"
        style={{ transform: "rotateX(72deg) rotateZ(24deg)" }}
      />

      <div className="animate-float relative flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(192,132,252,0.55),rgba(109,40,217,0.18)_60%,transparent_72%)] md:h-36 md:w-36">
        <Monogram className="h-14 w-14 md:h-20 md:w-20" />
      </div>
    </div>
  );
}
