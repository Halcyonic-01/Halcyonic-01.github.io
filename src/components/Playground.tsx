"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const Simulator = dynamic(
  () => import("./Simulator").then((module) => module.Simulator),
  {
    loading: () => (
      <div className="simulation-loading" role="status">
        Initializing local simulation…
      </div>
    ),
    ssr: false,
  },
);

export function Playground() {
  const [launched, setLaunched] = useState(false);
  return (
    <section id="playground" className="site-section playground-section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Interactive playground"
          title="Break it. Watch it heal."
          description="Experiment with the Kubernetes reconciliation loop in a local, browser-based simulation."
        />
        <Reveal className="playground-shell">
          <div className="panel-bar">
            <span>
              <span className="status-dot" /> sandbox / demo-cluster
            </span>
            <span className="simulation-label">
              Simulation · no live infrastructure
            </span>
          </div>
          {launched ? (
            <Simulator />
          ) : (
            <div className="sandbox-launch">
              <div className="sandbox-preview" aria-hidden>
                <div className="preview-control">
                  ⬡ <span>Control plane</span>
                </div>
                <div className="preview-branch" />
                <div className="preview-workers">
                  {[1, 2, 3].map((node) => (
                    <div key={node}>
                      <span>Worker 0{node}</span>
                      <div className="preview-pods">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="sandbox-copy">
                <h3>Start a demo cluster</h3>
                <p>
                  Deploy a workload, scale replicas and inject a pod failure.
                  Watch the controller reconcile the desired state and recover
                  the missing replica.
                </p>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => setLaunched(true)}
                >
                  <span aria-hidden>▶</span> Launch simulation
                </button>
              </div>
            </div>
          )}
          <div className="panel-footer">
            <span>Local execution · resets on refresh</span>
            <span>Educational model of Kubernetes behavior</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
