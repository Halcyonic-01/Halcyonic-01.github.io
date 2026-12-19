export type OpenSourceItem = {
  project: string;
  org: string;
  href: string;
  stack: string[];
  summary: string;
  bullets: string[];
  icon: "network" | "transit" | "brain" | "cluster";
  pullRequests: {
    number: number;
    title: string;
    href: string;
    date: string;
    status: "Merged" | "Open";
  }[];
};

export const openSource: OpenSourceItem[] = [
  {
    project: "Volcano",
    org: "Volcano · CNCF incubating project",
    href: "https://github.com/volcano-sh/volcano",
    stack: ["Go", "Kubernetes", "Scheduling", "Concurrency"],
    summary:
      "A Kubernetes-native batch scheduling system for high-performance and AI workloads.",
    bullets: [
      "Proposed a shared, lazily initialized session snapshot for predicates and nodeorder so preferred pod anti-affinity scoring sees tentative placements made earlier in the same batch scheduling session.",
      "Added regression coverage for both plugin orders, in-session allocate and rollback paths, and concurrent initialization. Validated behavior on a two-worker kind cluster.",
    ],
    pullRequests: [
      {
        number: 6561,
        title: "Synchronize session snapshot affinity indexes",
        href: "https://github.com/volcano-sh/volcano/pull/6561",
        date: "Dec 16, 2026",
        status: "Open",
      },
    ],
    icon: "cluster",
  },
  {
    project: "Kubeflow Hub",
    org: "Kubeflow · CNCF graduated project",
    href: "https://github.com/kubeflow/hub",
    stack: ["Go", "Tilt", "Kubernetes", "Developer Experience"],
    summary: "Cloud-native tooling for the machine learning ecosystem.",
    bullets: [
      "Fixed macOS compatibility in the Tilt development environment by replacing sleep infinity with tail -f /dev/null, allowing the same development setup to run on macOS and Linux.",
    ],
    pullRequests: [
      {
        number: 2796,
        title: "Fix macOS compatibility in Tilt development setup",
        href: "https://github.com/kubeflow/hub/pull/2796",
        date: "Jun 5, 2026",
        status: "Merged",
      },
    ],
    icon: "cluster",
  },
  {
    project: "InVesalius",
    org: "CTI Renato Archer",
    href: "https://github.com/invesalius/invesalius3",
    stack: ["Python", "i18n", "Neuronavigation"],
    summary:
      "An open-source medical imaging application used for 3D reconstruction and neuronavigation.",
    bullets: [
      "Diagnosed and resolved a NameError crash in the neuronavigation workflow: surface_geometry.py used the internationalization function without importing it, causing a silent runtime failure during smoothed scalp-surface updates. Added the missing `from invesalius.i18n import tr` import, consistent with 40+ other files in the codebase.",
    ],
    pullRequests: [
      {
        number: 1403,
        title: "Invalidate mask after image flip",
        href: "https://github.com/invesalius/invesalius3/pull/1403",
        date: "May 14, 2026",
        status: "Merged",
      },
      {
        number: 1386,
        title: "Ensure tracker sampling uses fresh coordinates",
        href: "https://github.com/invesalius/invesalius3/pull/1386",
        date: "Apr 28, 2026",
        status: "Merged",
      },
      {
        number: 1096,
        title: "Add missing internationalization import",
        href: "https://github.com/invesalius/invesalius3/pull/1096",
        date: "Feb 8, 2026",
        status: "Merged",
      },
    ],
    icon: "brain",
  },
  {
    project: "Internet Health Report",
    org: "CAIDA / IHR",
    href: "https://github.com/InternetHealthReport",
    stack: ["Python", "OS & File System", "Error Handling"],
    summary:
      "An open-source internet measurement platform used by researchers to track global network health.",
    bullets: [
      "Resolved a cross-platform crash in the crawler's create_tmp_dir() method where os.remove() failed on directories — replaced it with shutil.rmtree() and introduced a remove=False default so crawlers can safely reuse cached data on macOS and Linux.",
      "Fixed fragile RFC 3339 Nano timestamp parsing in the Alice Looking Glass crawler that failed on Go's 9-digit nanosecond format, handling varying fractional-second lengths, missing fractions and Z/offset suffixes — verified across 5 edge-case tests.",
    ],
    pullRequests: [
      {
        number: 234,
        title: "Preserve crawler cache with remove parameter",
        href: "https://github.com/InternetHealthReport/internet-yellow-pages/pull/234",
        date: "Feb 9, 2026",
        status: "Merged",
      },
      {
        number: 222,
        title: "Robust RFC3339Nano timestamp parsing",
        href: "https://github.com/InternetHealthReport/internet-yellow-pages/pull/222",
        date: "Jan 21, 2026",
        status: "Merged",
      },
    ],
    icon: "network",
  },
  {
    project: "OneBusAway",
    org: "Open Transit Software Foundation",
    href: "https://github.com/OneBusAway",
    stack: ["Go", "Docker", "Infrastructure"],
    summary:
      "An open-source real-time transit platform used by public transportation agencies.",
    bullets: [
      "Removed the -q (quiet) flag from wget in Docker health-check commands, letting failure diagnostics surface in container logs and reducing debugging friction across production and CI environments.",
    ],
    pullRequests: [
      {
        number: 197,
        title: "Enable verbose Docker health checks",
        href: "https://github.com/OneBusAway/maglev/pull/197",
        date: "Jan 22, 2026",
        status: "Merged",
      },
    ],
    icon: "transit",
  },
];

export type ProjectArchitecture = {
  label: string;
  input: string[];
  stages: { name: string; tech: string; detail: string }[];
  output: string;
};

export type Project = {
  eyebrow: string;
  title: string;
  description: string;
  stack: string[];
  /** Public GitHub repository for the project. */
  repo: string;
  highlights: string[];
  architecture: ProjectArchitecture;
};

export const projects: Project[] = [
  {
    eyebrow: "Kubernetes · platform engineering",
    title: "Chronicle — Kubernetes Incident Analysis",
    description:
      "A Kubernetes incident-analysis and guarded self-healing system that records cluster changes, reconstructs historical state, diagnoses failures and proposes approval-gated remediation.",
    stack: [
      "Go",
      "Kubernetes",
      "Kafka",
      "PostgreSQL",
      "Prometheus",
      "Loki",
      "Terraform",
      "Argo CD",
    ],
    repo: "https://github.com/Halcyonic-01/Chronicle",
    architecture: {
      label: "Incident response pipeline",
      input: ["Kubernetes API", "Prometheus / Loki", "GitOps events"],
      stages: [
        {
          name: "Collect",
          tech: "Go · Kafka",
          detail:
            "Collectors normalize cluster changes and failures into events, then stream them through Kafka.",
        },
        {
          name: "Analyze",
          tech: "PostgreSQL · RCA",
          detail:
            "The analyzer queries historical dependencies and scores upstream events to identify a likely root cause.",
        },
        {
          name: "Remediate",
          tech: "Approval gate",
          detail:
            "An approved plan is checked against current safety requirements before the worker acts and verifies recovery.",
        },
      ],
      output: "Verified workload recovery",
    },
    highlights: [
      "Collects Kubernetes events, Prometheus alerts, Loki logs and deployment changes. Stores a versioned dependency graph to reconstruct the state of a cluster at the time of an incident.",
      "Deterministic root-cause analysis ranks upstream events with explainable scores. A healing engine plans actions, requires OIDC approval, re-checks safety gates and verifies recovery.",
      "End-to-end testing on a disposable kind cluster, with Terraform EKS demo infrastructure and Argo CD applications. Real-cluster operation is designed for dry-run advice until production safety gates can be satisfied.",
    ],
  },
  {
    eyebrow: "Reliability / LLM quality",
    title: "DriftScope — LLM Quality Monitor",
    description:
      "A full-stack LLM quality monitoring platform with a FastAPI backend and a PostgreSQL store of versioned golden test cases, combining embedding cosine similarity with an LLM-as-judge for composite quality scoring.",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "SciPy",
      "Sentence-BERT",
    ],
    repo: "https://github.com/Halcyonic-01/DriftScope",
    architecture: {
      label: "LLM quality pipeline",
      input: ["Golden test cases", "LLM provider", "GitHub Actions"],
      stages: [
        {
          name: "Evaluate",
          tech: "FastAPI · SBERT",
          detail:
            "Versioned test cases are scored against model responses using semantic similarity and an LLM judge.",
        },
        {
          name: "Detect drift",
          tech: "SciPy · Postgres",
          detail:
            "Rolling score distributions and nightly embedding canaries help detect quality regressions and provider changes.",
        },
        {
          name: "Observe",
          tech: "Prometheus",
          detail:
            "Metrics and dashboards expose quality trends, with CI gates and alerts surfacing regressions.",
        },
      ],
      output: "Grafana · quality gate · alerts",
    },
    highlights: [
      "Statistical drift detector using Mann-Whitney U tests and Cohen's d effect size over rolling score distributions, flagging model regressions with statistical rigour rather than fixed thresholds.",
      "Nightly provider-change canary using SBERT centroid tracking to catch silent model swaps behind a fixed API name, with email alerting via smtplib.",
      "GitHub Actions CI/CD quality gate that blocks PRs on composite score regressions, plus Prometheus/Grafana observability across a Dockerized multi-service stack (API, Postgres, Prometheus, Grafana).",
    ],
  },
  {
    eyebrow: "Developer tools / browser runtime",
    title: "Editon — AI Code Editor",
    description:
      "An AI-powered online IDE with intelligent code completion driven by the Qwen2.5 Coder model and fill-in-the-middle predictions, in the spirit of GitHub Copilot.",
    stack: [
      "Next.js 15",
      "Prisma",
      "MongoDB",
      "Monaco Editor",
      "WebContainers",
      "OAuth",
    ],
    repo: "https://github.com/Halcyonic-01/Editon",
    architecture: {
      label: "Browser IDE architecture",
      input: ["Developer", "GitHub repo", "OAuth"],
      stages: [
        {
          name: "Edit",
          tech: "Monaco · Next.js",
          detail:
            "The browser editor loads project files and provides the editing interface.",
        },
        {
          name: "Complete",
          tech: "Qwen2.5 Coder",
          detail:
            "Fill-in-the-middle code predictions and chat modes assist with creating, reviewing and improving code.",
        },
        {
          name: "Run",
          tech: "WebContainers",
          detail:
            "A browser-hosted Node.js runtime provides an embedded terminal and live application preview.",
        },
      ],
      output: "Live preview · embedded terminal",
    },
    highlights: [
      "Integrated WebContainers so Node.js runs directly in the browser with live preview and an embedded terminal.",
      "AI chat assistant with multiple modes — chat, code review, fix and optimize — for day-to-day developer productivity.",
      "Secure auth via NextAuth with GitHub and Google OAuth, plus GitHub repository integration for loading templates and managing code.",
    ],
  },
];

export type Achievement = {
  place: string;
  event: string;
  host: string;
  detail: string;
  date: string;
};

export const achievements: Achievement[] = [
  {
    place: "3rd / 45",
    event: "HydraHacks — Agentic AI Hackathon",
    host: "Nitte Meenakshi Institute of Technology",
    detail: "AI-driven solutions and agentic systems.",
    date: "November 2025",
  },
  {
    place: "4th / 90",
    event: "BigHack",
    host: "Acharya Institute of Technology",
    detail: "Problem-solving under competitive time pressure.",
    date: "November 2025",
  },
  {
    place: "4th / 120",
    event: "PhaseShift Hackathon",
    host: "BMS College of Engineering",
    detail: "Competing against a large field of talented developers.",
    date: "May 2025",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "Go"],
  },
  {
    group: "Frameworks",
    items: ["Next.js", "React", "Express", "FastAPI"],
  },
  {
    group: "Tools & Infra",
    items: ["Docker", "Kubernetes", "Terraform", "Git", "MySQL"],
  },
];

export const education = {
  school: "Dayananda Sagar College of Engineering",
  degree: "B.E. in Information Science and Engineering",
  location: "Bengaluru, Karnataka",
  period: "2024 — 2028",
};
