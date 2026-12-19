"use client";

import { useState, type CSSProperties } from "react";
import type { ProjectArchitecture } from "@/lib/data";

export function DeploymentDiagram({
  architecture,
}: {
  architecture: ProjectArchitecture;
}) {
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const stage = architecture.stages[active];

  return (
    <div className="deployment-diagram">
      <div className="panel-bar">
        <span>{architecture.label}</span>
        <button
          type="button"
          className="quiet-button"
          onClick={() => setReplay((value) => value + 1)}
          aria-label={`Replay ${architecture.label}`}
        >
          ↻ Replay flow
        </button>
      </div>
      <div className="flow-diagram">
        <div className="flow-inputs">
          {architecture.input.map((input) => (
            <div key={input}>{input}</div>
          ))}
        </div>
        <div className="flow-merge" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <div className="flow-stages" key={replay}>
          {architecture.stages.map((item, index) => (
            <div
              className="flow-stage-wrap"
              key={item.name}
              style={{ "--stage-delay": `${index * 0.4}s` } as CSSProperties}
            >
              <button
                type="button"
                className={`flow-stage${active === index ? " flow-active" : ""}`}
                aria-pressed={active === index}
                aria-label={`Inspect ${architecture.label}: ${item.name}`}
                onClick={() => setActive(index)}
              >
                <span className="stage-dot" />
                <strong>{item.name}</strong>
                <span>{item.tech}</span>
              </button>
              {index < architecture.stages.length - 1 && (
                <span className="flow-arrow" aria-hidden>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="flow-down" aria-hidden>
          ↓
        </div>
        <div className="flow-output">
          <span className="status-dot" />
          {architecture.output}
        </div>
      </div>
      <div className="flow-inspector" aria-live="polite">
        <span className="micro">{stage.name}</span>
        <p>{stage.detail}</p>
      </div>
    </div>
  );
}
