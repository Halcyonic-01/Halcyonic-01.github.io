"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

const components = [
  {
    id: "api",
    name: "API server",
    description:
      "The cluster’s front door. All control-plane requests pass through the Kubernetes API.",
    x: 340,
    y: 131,
    size: 55,
    height: 43,
  },
  {
    id: "scheduler",
    name: "Scheduler",
    description:
      "Assigns unscheduled pods to suitable worker nodes using resource and placement constraints.",
    x: 189,
    y: 192,
    size: 44,
    height: 35,
  },
  {
    id: "etcd",
    name: "etcd",
    description:
      "The distributed key-value store holding the cluster’s desired and observed state.",
    x: 491,
    y: 192,
    size: 44,
    height: 35,
  },
  {
    id: "controller",
    name: "Controller manager",
    description:
      "Runs reconciliation loops that continually move the cluster toward its desired state.",
    x: 340,
    y: 253,
    size: 44,
    height: 35,
  },
  {
    id: "worker-1",
    name: "Worker 01",
    description:
      "A worker node runs the kubelet and container runtime, hosting scheduled application pods.",
    x: 125,
    y: 348,
    size: 65,
    height: 18,
  },
  {
    id: "worker-2",
    name: "Worker 02",
    description:
      "Workload replicas are distributed across nodes. Kubernetes can replace pods when they fail.",
    x: 340,
    y: 425,
    size: 65,
    height: 18,
  },
  {
    id: "worker-3",
    name: "Worker 03",
    description:
      "Cluster networking connects pods and services even when workloads run on different nodes.",
    x: 555,
    y: 348,
    size: 65,
    height: 18,
  },
] as const;

const routes = [
  "M285 131 L253 131 L189 174",
  "M395 131 L427 131 L491 174",
  "M340 155 V218",
  "M189 208 V256 L125 292 V330",
  "M340 270 V406",
  "M491 208 V256 L555 292 V330",
  "M125 366 L233 405 L340 443 L447 405 L555 366",
];

function Block({
  x,
  y,
  size,
  height,
  active = false,
  pod = false,
}: {
  x: number;
  y: number;
  size: number;
  height: number;
  active?: boolean;
  pod?: boolean;
}) {
  const half = size * 0.48;
  const top = `${x},${y - half - height} ${x + size},${y - height} ${x},${y + half - height} ${x - size},${y - height}`;
  const left = `${x - size},${y - height} ${x},${y + half - height} ${x},${y + half} ${x - size},${y}`;
  const right = `${x},${y + half - height} ${x + size},${y - height} ${x + size},${y} ${x},${y + half}`;
  return (
    <g
      className={`iso-block${active ? " selected" : ""}${pod ? " pod-block" : ""}`}
    >
      <polygon className="block-left" points={left} />
      <polygon className="block-right" points={right} />
      <polygon className="block-top" points={top} />
      {!pod && (
        <>
          <path
            className="block-detail"
            d={`M${x - size + 7} ${y - height + 10} l${size - 15} ${(size - 15) * 0.48}`}
          />
          <circle cx={x + size - 10} cy={y - 7} r="2.2" className="block-led" />
        </>
      )}
    </g>
  );
}

export function Topology() {
  const [selected, setSelected] =
    useState<(typeof components)[number]["id"]>("api");
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const current = components.find((component) => component.id === selected)!;

  useEffect(() => {
    const element = panel.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function selectWithKey(
    event: KeyboardEvent<SVGGElement>,
    id: typeof selected,
  ) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(id);
    }
  }

  return (
    <div
      className="topology-panel"
      ref={panel}
      data-paused={paused}
      data-in-view="true"
    >
      <div className="panel-bar">
        <span>
          <span className="status-dot" /> Kubernetes / cluster topology
        </span>
        <div className="topology-actions">
          <button
            type="button"
            className="quiet-button"
            onClick={() => {
              setPaused(false);
              setReplay((value) => value + 1);
            }}
            aria-label="Replay cluster startup"
          >
            ↻
          </button>
          <button
            type="button"
            className="quiet-button"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
          >
            {paused ? "▶ Resume" : "Ⅱ Pause"}
          </button>
        </div>
      </div>
      <div
        className="topology-viewport"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            paused ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const box = event.currentTarget.getBoundingClientRect();
          scene.current?.style.setProperty(
            "--tilt-x",
            `${(event.clientY - box.top - box.height / 2) / -45}deg`,
          );
          scene.current?.style.setProperty(
            "--tilt-y",
            `${(event.clientX - box.left - box.width / 2) / 45}deg`,
          );
        }}
        onPointerLeave={() => {
          scene.current?.style.setProperty("--tilt-x", "0deg");
          scene.current?.style.setProperty("--tilt-y", "0deg");
        }}
      >
        <div className="scene-corner top-left" aria-hidden />
        <div className="scene-corner bottom-right" aria-hidden />
        <div className="scene" ref={scene} key={replay}>
          <svg
            viewBox="0 32 680 474"
            className="topology-svg"
            aria-label="Illustrative Kubernetes topology. Select a component to inspect it."
          >
            <defs>
              <linearGradient id="platform-fill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#13283a" stopOpacity=".7" />
                <stop offset="1" stopColor="#0b1620" stopOpacity=".4" />
              </linearGradient>
              <pattern
                id="iso-grid"
                width="46"
                height="23"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 11.5 23 0 46 11.5 23 23Z"
                  fill="none"
                  stroke="#28495d"
                  strokeWidth=".65"
                  opacity=".55"
                />
              </pattern>
              <clipPath id="platform-clip">
                <path d="M340 55 655 213 340 470 25 213Z" />
              </clipPath>
            </defs>
            <path
              d="M340 55 655 213 340 470 25 213Z"
              fill="url(#platform-fill)"
              stroke="#304f65"
            />
            <path
              d="M340 470 655 213V224L340 481 25 224V213Z"
              fill="#0b1520"
              stroke="#22394b"
            />
            <path
              d="M340 55 655 213 340 470 25 213Z"
              fill="url(#iso-grid)"
              clipPath="url(#platform-clip)"
            />
            <path
              d="M340 63 590 191 340 319 90 191Z"
              fill="#10293b"
              fillOpacity=".75"
              stroke="#39779a"
              strokeDasharray="5 5"
            />
            <path
              d="M53 281 340 424 627 281"
              fill="none"
              stroke="#344a5e"
              strokeDasharray="4 6"
            />
            <text x="36" y="79" className="scene-caption">
              CONTROL PLANE
            </text>
            <path d="M36 87H110L152 109" className="scene-leader" />
            <text x="35" y="292" className="scene-caption">
              WORKER NODES
            </text>
            <path d="M35 300H72" className="scene-leader" />
            {routes.map((path, index) => (
              <g key={path}>
                <path d={path} className="network-rail" />
                <path
                  d={path}
                  className="network-flow"
                  style={
                    { "--flow-delay": `${index * -0.48}s` } as CSSProperties
                  }
                />
              </g>
            ))}
            {components.map((component, index) => {
              const worker = component.id.startsWith("worker");
              const active = selected === component.id;
              return (
                <g
                  key={component.id}
                  className={`cluster-node ${active ? "node-selected" : ""}`}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${component.name}`}
                  aria-pressed={active}
                  onClick={() => setSelected(component.id)}
                  onKeyDown={(event) => selectWithKey(event, component.id)}
                  style={
                    { "--boot-delay": `${index * 0.23}s` } as CSSProperties
                  }
                >
                  <rect
                    x={component.x - component.size - 7}
                    y={
                      component.y -
                      component.size * 0.48 -
                      component.height -
                      (worker ? 28 : 7)
                    }
                    width={(component.size + 7) * 2}
                    height={
                      component.size + component.height + (worker ? 70 : 39)
                    }
                    rx="6"
                    className="node-hit"
                  />
                  <Block {...component} active={active} />
                  {worker ? (
                    <g className="scheduled-pods">
                      {[-1, 0, 1].map((pod, i) => (
                        <g
                          key={pod}
                          className="scheduled-pod"
                          style={
                            {
                              "--pod-delay": `${1.4 + index * 0.25 + i * 0.2}s`,
                            } as CSSProperties
                          }
                        >
                          <Block
                            x={component.x + pod * 31}
                            y={component.y - 19 + Math.abs(pod) * 3}
                            size={17}
                            height={28}
                            pod
                          />
                        </g>
                      ))}
                    </g>
                  ) : (
                    <g
                      className="component-symbol"
                      transform={`translate(${component.x} ${component.y - component.height})`}
                    >
                      {component.id === "api" ? (
                        <>
                          <path d="M0 -17 22 -7 22 7 0 17 -22 7 -22 -7Z" />
                          <path d="M0 -7 9 -3 9 3 0 7 -9 3 -9 -3Z" />
                        </>
                      ) : component.id === "etcd" ? (
                        <>
                          <ellipse cy="-7" rx="15" ry="6" />
                          <path d="M-15 -7V6C-15 14 15 14 15 6V-7 M-15 0C-15 8 15 8 15 0" />
                        </>
                      ) : component.id === "scheduler" ? (
                        <>
                          <path d="M-13 -10H13V10H-13Z M-6 -3H6 M-6 3H3" />
                          <path d="M-6 -14V-8 M6 -14V-8" />
                        </>
                      ) : (
                        <>
                          <circle r="11" />
                          <path d="M0 -15V-7 M0 7V15 M-16 0H-7 M7 0H16" />
                          <circle r="3" />
                        </>
                      )}
                    </g>
                  )}
                  <text
                    x={component.x}
                    y={component.y + component.size * 0.48 + 17}
                    className="node-label"
                    textAnchor="middle"
                  >
                    {component.name}
                  </text>
                  {worker && (
                    <text
                      x={component.x}
                      y={component.y + component.size * 0.48 + 31}
                      className="node-subtitle"
                      textAnchor="middle"
                    >
                      3 pods · Ready
                    </text>
                  )}
                </g>
              );
            })}
            <g className="scene-axis" transform="translate(624 438)">
              <path d="M0 20V0M0 20l-18 9M0 20l18 9" />
              <text x="-4" y="-5">
                Z
              </text>
              <text x="-29" y="34">
                X
              </text>
              <text x="21" y="34">
                Y
              </text>
            </g>
          </svg>
        </div>
        <div className="topology-legend">
          <span>
            <i className="legend-swatch" /> Control plane
          </span>
          <span>
            <i className="legend-swatch pod-swatch" /> Pod
          </span>
          <span>
            <i className="legend-line" /> Network
          </span>
        </div>
      </div>
      <div className="topology-inspector" aria-live="polite">
        <div>
          <span className="micro">Component inspector</span>
          <h2 className="inspector-name">{current.name}</h2>
          <select
            className="component-select"
            aria-label="Inspect cluster component"
            value={selected}
            onChange={(event) =>
              setSelected(event.target.value as typeof selected)
            }
          >
            {components.map((component) => (
              <option key={component.id} value={component.id}>
                {component.name}
              </option>
            ))}
          </select>
        </div>
        <p>{current.description}</p>
      </div>
      <div className="panel-footer">
        <span>Illustrative cluster · simulation</span>
        <span>
          Click a component to inspect <span aria-hidden>↗</span>
        </span>
      </div>
    </div>
  );
}
