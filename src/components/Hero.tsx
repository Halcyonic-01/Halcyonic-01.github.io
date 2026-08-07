"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { ArrowUpRight, DiscordIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const ROLES = [
  "Software Engineer",
  "Open Source Contributor",
  "Backend & DevOps Tinkerer",
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Subscribes to the OS "reduce motion" setting; SSR-safe via the server snapshot. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED_MOTION_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

type TypeState = { index: number; text: string; deleting: boolean };

function useTypewriter(words: string[], enabled: boolean) {
  const [state, setState] = useState<TypeState>({ index: 0, text: "", deleting: false });

  useEffect(() => {
    if (!enabled) return;

    const { index, text, deleting } = state;
    const current = words[index % words.length];
    const done = !deleting && text === current;
    const cleared = deleting && text === "";
    const delay = done ? 1900 : cleared ? 220 : deleting ? 35 : 65;

    const timer = window.setTimeout(() => {
      setState((s) => {
        if (done) return { ...s, deleting: true };
        if (cleared) return { index: s.index + 1, text: "", deleting: false };
        return {
          ...s,
          text: deleting
            ? current.slice(0, s.text.length - 1)
            : current.slice(0, s.text.length + 1),
        };
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [state, words, enabled]);

  const word = words[state.index % words.length];
  return { text: enabled ? state.text : words[0], word };
}

/** "a Software Engineer" vs "an Open Source Contributor". */
const articleFor = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const { text: typed, word } = useTypewriter(ROLES, !reducedMotion);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28"
    >
      {/* Ambient glows */}
      <div
        className="glow left-[-10%] top-[-8%] h-[38rem] w-[38rem] bg-accent-700/25"
        aria-hidden
      />
      <div
        className="glow right-[-14%] top-[18%] h-[32rem] w-[32rem] bg-accent-500/15"
        aria-hidden
      />
      <GridBackdrop />

      <div className="container-page relative z-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
          <Avatar />
          <blockquote className="font-display text-2xl leading-tight text-fg-muted sm:text-3xl md:text-4xl">
            <p>
              Talk is cheap.
              <br />
              Show me the <span className="text-gradient font-semibold">code</span>.
            </p>
            <cite className="mt-2 block font-sans text-xs not-italic tracking-[0.18em] text-fg-subtle uppercase">
              — Linus Torvalds
            </cite>
          </blockquote>
        </div>

        <h1 className="mt-10 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl md:mt-14 md:text-6xl lg:text-7xl">
          I&apos;m {articleFor(word)}{" "}
          <span className="text-gradient">
            {typed || " "}
          </span>
          <span
            className="animate-caret ml-1 inline-block w-[3px] translate-y-[0.08em] self-stretch bg-accent-300 align-middle"
            style={{ height: "0.85em" }}
            aria-hidden
          />
          <span className="sr-only">{ROLES.join(", ")}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-fg-muted sm:text-base md:mt-8 md:leading-8">
          A third-year Information Science student at{" "}
          <span className="text-fg">Dayananda Sagar College of Engineering</span>, Bengaluru.
          I gravitate toward problems that are hard to get right — a monitor that catches LLM
          quality drift before users do, an AI code editor that runs Node.js in the browser.
          Mostly I care about the unglamorous parts: correctness, performance, and code that
          still reads well six months later.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3 md:mt-11">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-accent-600 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-500 hover:shadow-[0_0_32px_-4px_var(--color-accent-500)]"
          >
            View my work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={site.socials.email}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-6 py-3 text-sm font-medium text-fg transition-colors hover:bg-white/5"
          >
            <MailIcon className="h-4 w-4" />
            Get in touch
          </a>

          <div className="ml-1 flex items-center gap-2">
            <SocialLink href={site.socials.github} label="GitHub">
              <GitHubIcon className="h-[18px] w-[18px]" />
            </SocialLink>
            <SocialLink href={site.socials.linkedin} label="LinkedIn">
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </SocialLink>
            <SocialLink href={site.socials.discord} label="Discord">
              <DiscordIcon className="h-[18px] w-[18px]" />
            </SocialLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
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

function Avatar() {
  return (
    <div className="relative shrink-0">
      <div
        className="absolute inset-0 rounded-2xl bg-accent-500/40 blur-2xl"
        aria-hidden
      />
      <div className="glass relative h-20 w-20 overflow-hidden rounded-2xl md:h-24 md:w-24">
        <Image
          src="/avatar.jpg"
          alt={`Portrait of ${site.name}`}
          width={192}
          height={192}
          priority
          sizes="96px"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

function GridBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(168,132,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,132,255,0.12) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
      }}
    />
  );
}
