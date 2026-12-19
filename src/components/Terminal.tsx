"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const commands = {
  about: {
    text: "Kushagra Singh · Software engineer and Information Science student in Bengaluru.",
    href: "#profile",
    label: "View profile",
  },
  skills: {
    text: "Development → containers → CI/CD → orchestration → infrastructure → observability.",
    href: "#about",
    label: "Inspect the stack",
  },
  projects: {
    text: "Chronicle, DriftScope and Editon. Explore their architecture and technical details.",
    href: "#work",
    label: "View projects",
  },
  contributions: {
    text: "Selected upstream work in Volcano, Kubeflow, Internet Health Report, OneBusAway and InVesalius.",
    href: "#open-source",
    label: "View contributions",
  },
  playground: {
    text: "Deploy, scale and recover pods in the simulated cluster.",
    href: "#playground",
    label: "Launch playground",
  },
  resume: {
    text: "View the résumé summary compiled from verified portfolio information.",
    href: "/resume/",
    label: "Open résumé",
  },
  contact: {
    text: `Email: ${site.email}`,
    href: "#contact",
    label: "Contact details",
  },
} as const;
type Command = keyof typeof commands;
type Output = {
  command: string;
  text: string;
  link?: { href: string; label: string };
};

export function Terminal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<Output[]>([]);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    input.current?.focus();
    return () => {
      element?.close();
    };
  }, []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [history]);
  function run(command: string) {
    const normalized = command.trim().toLowerCase();
    if (!normalized) return;
    setValue("");
    if (normalized === "clear") {
      setHistory([]);
      return;
    }
    const result = Object.hasOwn(commands, normalized)
      ? commands[normalized as Command]
      : null;
    const output: Output =
      normalized === "help"
        ? {
            command,
            text: `Available commands: help, ${Object.keys(commands).join(", ")}, clear.`,
          }
        : result
          ? { command, text: result.text, link: result }
          : {
              command,
              text: `Command not found: ${normalized}. Type help for available commands.`,
            };
    setHistory((previous) => [...previous.slice(-30), output]);
    input.current?.focus();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(value);
  }
  return (
    <dialog
      ref={dialog}
      className="terminal-dialog"
      aria-labelledby="terminal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="terminal-window">
        <div className="panel-bar">
          <h2 id="terminal-title">
            <span className="status-dot" /> ks@control-plane:~
          </h2>
          <button
            className="quiet-button"
            onClick={onClose}
            aria-label="Close terminal"
          >
            Esc ×
          </button>
        </div>
        <div className="terminal-log" ref={log} role="log" aria-live="polite">
          <p>Welcome to the Control Plane.</p>
          <p className="terminal-muted">
            Type <strong>help</strong> or select a command below.
          </p>
          {history.map((entry, index) => (
            <div className="terminal-output" key={index}>
              <p className="terminal-command">$ {entry.command}</p>
              <p>{entry.text}</p>
              {entry.link && (
                <a href={entry.link.href} onClick={onClose}>
                  {entry.link.label} ↗
                </a>
              )}
            </div>
          ))}
        </div>
        <div className="terminal-suggestions">
          {["help", ...Object.keys(commands)].map((command) => (
            <button type="button" onClick={() => run(command)} key={command}>
              {command}
            </button>
          ))}
        </div>
        <form className="terminal-form" onSubmit={submit}>
          <label htmlFor="terminal-input" aria-label="Enter command">
            $
          </label>
          <input
            ref={input}
            id="terminal-input"
            autoComplete="off"
            spellCheck={false}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Enter a command"
          />
          <button className="quiet-button" type="submit">
            Run ↵
          </button>
        </form>
      </div>
    </dialog>
  );
}
