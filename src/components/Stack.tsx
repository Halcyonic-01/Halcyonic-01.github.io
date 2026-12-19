"use client";

import { useState } from "react";
import { skills } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";

const layers = [
  {
    title: "Development",
    icon: "</>",
    tech: [...skills[0].items, ...skills[1].items, "MySQL", "PostgreSQL"],
    description:
      "Application and service development, from Go-based Kubernetes tooling to Python backends and TypeScript interfaces.",
    proof: "Chronicle, DriftScope, Editon",
    href: "#work",
  },
  {
    title: "Containerization",
    icon: "▣",
    tech: ["Docker", "Docker Compose"],
    description:
      "Package services into reproducible containers and orchestrate multi-service local environments.",
    proof: "DriftScope’s Dockerized API, database and monitoring services",
    href: "#work",
  },
  {
    title: "CI/CD",
    icon: "↳",
    tech: ["Git", "GitHub Actions", "Argo CD"],
    description:
      "Automate checks and releases, use quality gates for regressions and explore GitOps-based deployment workflows.",
    proof: "DriftScope quality gate and Chronicle GitOps integration",
    href: "#work",
  },
  {
    title: "Orchestration",
    icon: "⬡",
    tech: ["Kubernetes", "kind", "Volcano"],
    description:
      "Manage declarative workloads, reason about pod placement, dependency graphs and reconciliation.",
    proof: "Chronicle and upstream Volcano scheduler work",
    href: "#open-source",
  },
  {
    title: "Infrastructure as Code",
    icon: "▧",
    tech: ["Terraform"],
    description:
      "Describe infrastructure as versioned configuration, making environments repeatable and reviewable.",
    proof: "Chronicle EKS demo infrastructure",
    href: "#work",
  },
  {
    title: "Cloud infrastructure",
    icon: "☁",
    tech: ["AWS", "EKS", "Networking"],
    description:
      "Explore managed Kubernetes infrastructure and its underlying networking and deployment requirements through documented demo environments.",
    proof: "Chronicle Terraform EKS demo",
    href: "#work",
  },
  {
    title: "Observability",
    icon: "⌁",
    tech: ["Prometheus", "Grafana", "Loki"],
    description:
      "Connect metrics, alerts and logs with workload state to understand incidents and detect regressions.",
    proof: "Chronicle event collection and DriftScope quality monitoring",
    href: "#work",
  },
];

export function Stack() {
  const [active, setActive] = useState(3);
  const layer = layers[active];
  return (
    <section id="about" className="site-section stack-section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Technology architecture"
          title="From commit to cluster."
          description="My stack is a connected system. Explore the layers that take an idea from code to a running, observable workload."
        />
        <Reveal className="stack-layout">
          <div className="stack-diagram">
            <div className="panel-bar">
              <span>
                <span className="status-dot" /> Delivery architecture
              </span>
              <span>Inspect a layer</span>
            </div>
            <div className="layer-list">
              {layers.map((item, index) => (
                <div key={item.title} className="layer-wrap">
                  <button
                    type="button"
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                    className={`layer-button ${active === index ? "layer-active" : ""}`}
                  >
                    <span className="layer-icon" aria-hidden>
                      {item.icon}
                    </span>
                    <span className="layer-name">{item.title}</span>
                    <span className="layer-preview">
                      {item.tech.slice(0, 3).join(" · ")}
                    </span>
                    <span className="layer-chevron" aria-hidden>
                      ↗
                    </span>
                  </button>
                  {active === index && (
                    <LayerInspector
                      layer={layer}
                      className="mobile-layer-inspector"
                    />
                  )}
                  {index < layers.length - 1 && (
                    <span className="layer-connector" aria-hidden />
                  )}
                </div>
              ))}
            </div>
            <div className="panel-footer">
              <span>Source → delivery → runtime → feedback</span>
            </div>
          </div>
          <LayerInspector layer={layer} className="desktop-layer-inspector" />
        </Reveal>
      </div>
    </section>
  );
}

function LayerInspector({
  layer,
  className,
}: {
  layer: (typeof layers)[number];
  className: string;
}) {
  return (
    <aside className={`stack-inspector ${className}`} aria-live="polite">
      <p className="micro">
        <span className="status-dot" /> Layer inspector
      </p>
      <div className="large-layer-icon" aria-hidden>
        {layer.icon}
      </div>
      <h3>{layer.title}</h3>
      <p>{layer.description}</p>
      <div className="tech-list">
        {layer.tech.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <div className="stack-proof">
        <span className="micro">In practice</span>
        <a href={layer.href}>
          {layer.proof} <ArrowUpRight />
        </a>
      </div>
    </aside>
  );
}
