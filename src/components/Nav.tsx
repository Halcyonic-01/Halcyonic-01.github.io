"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { GitHubIcon } from "./icons";

const Terminal = dynamic(
  () => import("./Terminal").then((module) => module.Terminal),
  { ssr: false },
);

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const terminalTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setTerminalOpen((value) => !value);
      }
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const sections = ["#top", ...navLinks.map((link) => link.href)];
    const onScroll = () => {
      const current = sections
        .filter(
          (id) =>
            (document.querySelector(id)?.getBoundingClientRect().top ??
              Infinity) <= 160,
        )
        .at(-1);
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      setActive(atBottom ? "#contact" : (current ?? "#top"));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <header className="site-header">
      <nav className="container-page nav-inner" aria-label="Primary">
        <a
          className="brand"
          href="#top"
          aria-label={`${site.name}, home`}
          onClick={() => setMenuOpen(false)}
        >
          <Monogram />
          <span>
            ks<span className="brand-accent">.</span>
            <span className="brand-name"> / control-plane</span>
          </span>
        </a>
        <ul className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                className={active === link.href ? "nav-active" : ""}
                aria-current={active === link.href ? "location" : undefined}
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a
            className="nav-github"
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <GitHubIcon />
          </a>
          <button
            ref={terminalTrigger}
            type="button"
            className="terminal-trigger"
            onClick={() => {
              setMenuOpen(false);
              setTerminalOpen(true);
            }}
          >
            <span className="terminal-symbol" aria-hidden>
              ›_
            </span>
            <span>Terminal</span>
            <kbd>⌘ K</kbd>
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </nav>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
      {terminalOpen && (
        <Terminal
          onClose={() => {
            setTerminalOpen(false);
            terminalTrigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </header>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={`monogram ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 3 36 12v16L20 37 4 28V12Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="m4 12 16 9 16-9M20 21v16M12 8l16 9"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M14 16v9l6 3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
