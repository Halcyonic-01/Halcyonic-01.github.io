export type OpenSourceItem = {
  project: string;
  org: string;
  href: string;
  stack: string[];
  summary: string;
  bullets: string[];
  icon: "network" | "transit" | "brain";
};

export const openSource: OpenSourceItem[] = [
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
    icon: "transit",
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
    icon: "brain",
  },
];

export type Project = {
  eyebrow: string;
  title: string;
  description: string;
  stack: string[];
  /** Public GitHub repository for the project. */
  repo: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    eyebrow: "Featured Project",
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
    highlights: [
      "Statistical drift detector using Mann-Whitney U tests and Cohen's d effect size over rolling score distributions, flagging model regressions with statistical rigour rather than fixed thresholds.",
      "Nightly provider-change canary using SBERT centroid tracking to catch silent model swaps behind a fixed API name, with email alerting via smtplib.",
      "GitHub Actions CI/CD quality gate that blocks PRs on composite score regressions, plus Prometheus/Grafana observability across a Dockerized multi-service stack (API, Postgres, Prometheus, Grafana).",
    ],
  },
  {
    eyebrow: "Featured Project",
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
  { group: "Languages", items: ["Python", "C++", "JavaScript", "TypeScript", "Go"] },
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
