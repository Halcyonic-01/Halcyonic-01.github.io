"use client";

import { useEffect, useReducer, useRef } from "react";

type Phase = "idle" | "scheduling" | "running" | "recovering";
type State = { desired: number; ready: number; phase: Phase; events: string[] };
type Action =
  | { type: "deploy" | "fail" | "complete" | "reset" }
  | { type: "scale"; count: number };
const initial: State = {
  desired: 0,
  ready: 0,
  phase: "idle",
  events: ["Cluster initialized. Waiting for a workload."],
};
function log(state: State, message: string) {
  return [...state.events.slice(-8), message];
}
function reducer(state: State, action: Action): State {
  if (action.type === "reset") return initial;
  if (action.type === "deploy" && state.phase === "idle")
    return {
      desired: 3,
      ready: 0,
      phase: "scheduling",
      events: log(
        state,
        "Deployment/demo created. Scheduler assigning 3 pods.",
      ),
    };
  if (
    action.type === "scale" &&
    state.phase === "running" &&
    action.count >= 1 &&
    action.count <= 9
  )
    return {
      desired: action.count,
      ready: Math.min(state.ready, action.count),
      phase: "scheduling",
      events: log(
        state,
        `Deployment/demo scaled to ${action.count} replicas. Reconciling.`,
      ),
    };
  if (action.type === "fail" && state.phase === "running")
    return {
      ...state,
      ready: state.ready - 1,
      phase: "recovering",
      events: log(
        state,
        "Pod failed. ReplicaSet detected a missing ready replica; creating replacement.",
      ),
    };
  if (
    action.type === "complete" &&
    (state.phase === "scheduling" || state.phase === "recovering")
  )
    return {
      ...state,
      ready: state.desired,
      phase: "running",
      events: log(
        state,
        state.phase === "recovering"
          ? "Replacement pod ready. Desired state restored."
          : `All ${state.desired} replicas are ready.`,
      ),
    };
  return state;
}

export function Simulator() {
  const [state, dispatch] = useReducer(reducer, initial);
  const deployButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    deployButton.current?.focus({ preventScroll: true });
  }, []);
  const busy = state.phase === "scheduling" || state.phase === "recovering";
  useEffect(() => {
    if (!busy) return;
    const timer = window.setTimeout(
      () => dispatch({ type: "complete" }),
      state.phase === "recovering" ? 2400 : 1000,
    );
    return () => window.clearTimeout(timer);
  }, [busy, state.phase, state.desired]);
  const podSlots = Array.from({ length: state.desired }, (_, index) => ({
    index,
    ready: index < state.ready,
  }));
  return (
    <div className="simulator">
      <div className="sim-main">
        <div className="sim-stats">
          <div>
            <span>Desired replicas</span>
            <strong>{state.desired}</strong>
          </div>
          <div>
            <span>Ready replicas</span>
            <strong>
              {state.ready}
              <small> / {state.desired}</small>
            </strong>
          </div>
          <div>
            <span>Workload state</span>
            <strong className={`sim-phase ${state.phase}`}>
              {state.phase === "idle"
                ? "Idle"
                : state.phase === "running"
                  ? "Ready"
                  : state.phase === "recovering"
                    ? "Recovering"
                    : "Scheduling"}
            </strong>
          </div>
        </div>
        <div className="sim-cluster">
          <div className="sim-control">
            <span>⬡</span>{" "}
            <div>
              <strong>Control plane</strong>
              <small>ReplicaSet · Scheduler</small>
            </div>
          </div>
          <div className="preview-branch" />
          <div className="sim-workers">
            {[0, 1, 2].map((worker) => (
              <div className="sim-worker" key={worker}>
                <p>
                  <span className="status-dot" /> Worker 0{worker + 1}
                </p>
                <div className="sim-pods">
                  {podSlots
                    .filter((pod) => pod.index % 3 === worker)
                    .map((pod) => (
                      <div
                        key={pod.index}
                        className={`sim-pod ${pod.ready ? "pod-ready" : state.phase === "recovering" ? "pod-recovering" : "pod-pending"}`}
                      >
                        <span aria-hidden>▣</span>
                        <span>pod-{pod.index + 1}</span>
                        <small>
                          {pod.ready
                            ? "Ready"
                            : state.phase === "recovering"
                              ? "Replacing"
                              : "Pending"}
                        </small>
                      </div>
                    ))}
                  {!podSlots.some((pod) => pod.index % 3 === worker) && (
                    <span className="empty-worker">No pods</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sim-controls">
          <button
            ref={deployButton}
            className="button button-primary"
            disabled={state.phase !== "idle"}
            onClick={() => dispatch({ type: "deploy" })}
          >
            Deploy workload
          </button>
          <button
            className="button button-outline"
            disabled={state.phase !== "running" || state.desired >= 9}
            onClick={() =>
              dispatch({ type: "scale", count: state.desired + 1 })
            }
          >
            + Scale
          </button>
          <button
            className="button button-outline"
            disabled={state.phase !== "running" || state.desired <= 1}
            onClick={() =>
              dispatch({ type: "scale", count: state.desired - 1 })
            }
          >
            − Scale
          </button>
          <button
            className="button button-danger"
            disabled={state.phase !== "running"}
            onClick={() => dispatch({ type: "fail" })}
          >
            Inject pod failure
          </button>
          <button
            className="button button-outline"
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset
          </button>
        </div>
      </div>
      <aside className="sim-events">
        <p className="micro">Event log</p>
        <div
          className="event-stream"
          role="log"
          aria-label="Simulation event log"
          aria-live="polite"
        >
          {state.events.map((event, index) => (
            <p key={`${index}-${event}`}>
              <span aria-hidden>›</span> {event}
            </p>
          ))}
        </div>
      </aside>
    </div>
  );
}
