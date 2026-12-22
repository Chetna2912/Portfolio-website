export const profile = {
  name: "Chetna Nagar",
  title: "Full-Stack Developer | Agentic AI | AI/ML | Data Science",
  summary:
    "B.S. Data Science student at IIT Madras with hands-on full-stack development experience. I build intelligent, reliable, and production-oriented applications using Agentic AI, Machine Learning, and modern software engineering technologies.",
  location: "Bengaluru, India",
  email: "chetnanagar2912@gmail.com",
  phone: "+91 7740927688",
  showPhone: false,
  linkedin: "https://www.linkedin.com/in/chetna-nagar-011b73324/",
  github: "https://github.com/Chetna2912",
  leetcode: "https://leetcode.com/u/Chetna_Nagar/",
};

export const about = {
  summary: [
    "I am a B.S. Data Science student at IIT Madras with hands-on full-stack internship experience building production features with Angular, Laravel, and REST APIs.",
    "My projects span Agentic AI, MCP, natural-language analytics, machine learning, and data engineering. I focus on dependable software with validated data, traceable execution, and human oversight.",
  ],
};

export const skillGroups = [
  {
    title: "Programming Languages",
    color: "var(--teal)",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    color: "var(--teal)",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Optical Character Recognition",
      "Anomaly Detection",
      "scikit-learn",
      "PyTorch",
      "Hugging Face",
      "pandas",
      "NumPy",
    ],
  },
  {
    title: "Generative AI & Agentic Systems",
    color: "var(--teal)",
    items: [
      "Generative AI",
      "Agentic AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "LangChain",
      "LangGraph",
      "Model Context Protocol",
    ],
  },
  {
    title: "Backend & APIs",
    color: "var(--teal)",
    items: [
      "FastAPI",
      "Django",
      "Flask",
      "Laravel",
      "RESTful APIs",
      "Pydantic",
      "SQLAlchemy",
      "Celery",
    ],
  },
  {
    title: "Frontend Development",
    color: "var(--teal)",
    items: ["React", "Angular", "Vue.js", "HTML5", "CSS3", "TypeScript", "Recharts"],
  },
  {
    title: "Databases",
    color: "var(--teal)",
    items: ["PostgreSQL", "MySQL", "SQLite", "Redis", "Data Validation"],
  },
  {
    title: "DevOps & MLOps",
    color: "var(--teal)",
    items: [
      "MLOps",
      "Model Deployment",
      "Docker",
      "Linux",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "Railway",
      "Weights & Biases",
    ],
  },
  {
    title: "Tools & Engineering Practices",
    color: "var(--teal)",
    items: [
      "pytest",
      "Software Testing",
      "Software Development Life Cycle",
      "Agile Methodology",
      "Jira",
      "Data Structures & Algorithms",
    ],
  },
];

export const projectCategories = [
  "All Projects",
  "Agentic AI & GenAI",
  "AI & Machine Learning",
  "Full-Stack Development",
  "Data Analytics",
  "MLOps & Developer Tools",
];

export const coreSkills = [
  "Python",
  "FastAPI",
  "Agentic AI",
  "Model Context Protocol",
  "React",
  "PostgreSQL",
  "Docker",
];

const projectEntries = [
  {
    id: "agentops",
    featured: true,
    name: "AgentOps",
    category: "AI Workflow Orchestration & Evaluation Platform",
    categories: ["Agentic AI & GenAI", "Full-Stack Development", "MLOps & Developer Tools"],
    description:
      "An orchestration and evaluation platform for building, running, and monitoring AI business workflows with human oversight and traceable execution.",
    stack: ["Python", "FastAPI", "Celery", "Next.js", "PostgreSQL", "pgvector", "Redis", "Docker Compose", "LangGraph"],
    highlights: [
      "Immutable workflow versions with human approval gates",
      "Resumable execution using PostgreSQL checkpoints and Celery",
      "Workspace isolation, RBAC, and secrets redaction",
      "Deterministic evaluation suite for repeatable workflow testing",
    ],
    github: "https://github.com/Chetna2912/AgentOps",
    demo: "https://agentops.up.railway.app",
    preview: {
      type: "image",
      image: "https://agentops.up.railway.app/guide/workflow.svg?v=2",
      alt: "AgentOps workflow editor showing the payment support workflow graph.",
      label: "Workflow editor preview",
      note: "Screenshot from the deployed AgentOps demo. Select the preview or Live Demo to open the app.",
    },
    details: [
      {
        title: "Problem",
        text: "Business workflows that use AI need more than a chat interface: they need controlled tool execution, human decisions for sensitive actions, and traces that operators can inspect.",
      },
      {
        title: "Solution & architecture",
        text: "A modular FastAPI service coordinates a Next.js application and asynchronous Celery workers. PostgreSQL stores workflow versions and execution checkpoints; Redis provides the broker and supporting runtime services.",
      },
      {
        title: "Engineering decisions",
        text: "Published workflow versions are immutable. Sensitive tool actions pause for human approval bound to a SHA-256 digest of the canonical payload and workflow version. Unique idempotency keys protect side effects under at-least-once queue delivery.",
      },
      {
        title: "Security & reliability",
        text: "The documented demo uses sandbox refunds rather than a real payment processor. The platform also applies workspace isolation, role-based access control, and write-time secrets redaction.",
      },
      {
        title: "Testing & evaluation",
        text: "The repository documents deterministic evaluation coverage and unit, web, and Playwright test commands. No performance or accuracy results are claimed here.",
      },
    ],
  },
  {
    id: "ai-risk-manager",
    featured: true,
    name: "AI Risk Manager",
    category: "Fraud Detection & Risk Analytics Platform",
    categories: ["AI & Machine Learning", "Full-Stack Development", "Data Analytics"],
    description:
      "A fraud-risk analytics platform that profiles transaction data, explains risk signals, surfaces suspicious patterns, and keeps high-impact decisions reviewable.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "scikit-learn", "pandas", "React", "TypeScript", "Recharts", "PostgreSQL", "pytest"],
    highlights: [
      "Hybrid 0–100 scores combine logistic regression, Isolation Forest, and transparent rules",
      "Fraud spikes use a two-proportion z-test; rings use entity-graph components",
      "High-impact actions require approval and are written to an audit trail",
      "Chronological evaluation and regression tests guard against data leakage",
    ],
    github: "https://github.com/Chetna2912/AI-Risk-Manager",
    demo: "https://ai-risk-manager-1-i6zc.onrender.com/",
    preview: {
      type: "live",
      label: "Live application preview",
      note: "The dashboard is reachable; its initial screen asks visitors to generate or upload a dataset.",
    },
    details: [
      {
        title: "Problem",
        text: "Fraud teams need explainable risk signals, coordinated-pattern discovery, and cost-aware decisions—not just an opaque binary classifier.",
      },
      {
        title: "Solution & architecture",
        text: "A React and TypeScript dashboard communicates with a FastAPI service. The analysis pipeline profiles and validates input, engineers features, combines transparent rules with supervised and anomaly models, and computes exposure and threshold trade-offs.",
      },
      {
        title: "Engineering decisions",
        text: "The documented pipeline uses chronological splits and historical-only entity features. When labels are missing, it explicitly falls back to unsupervised analysis instead of fabricating supervised metrics.",
      },
      {
        title: "Security & reliability",
        text: "A deterministic policy engine constrains actions, high-impact decisions require human approval, and changes are recorded in an append-only audit trail. The optional AI investigator has read-only analytical tools.",
      },
      {
        title: "Testing & evaluation",
        text: "The repository includes regression tests for schema-inference and temporal/target-leakage bugs. It reports held-out, data-dependent metrics rather than hard-coded performance claims.",
      },
    ],
  },
  {
    id: "querymind",
    featured: true,
    name: "QueryMind",
    category: "Natural-Language Analytics Agent for PostgreSQL",
    categories: ["Agentic AI & GenAI", "Full-Stack Development", "Data Analytics"],
    description:
      "A natural-language analytics agent that discovers a PostgreSQL schema, drafts read-only SQL, and presents results as interactive charts with plain-English insights.",
    stack: ["Python", "FastAPI", "FastMCP", "React", "TypeScript", "PostgreSQL", "Recharts", "Server-Sent Events", "Docker Compose"],
    highlights: [
      "MCP tools discover tables and schemas for grounded query generation",
      "Read-only database role plus SELECT-only, single-statement validation",
      "Self-correction retries up to three times with an SSE execution trace",
      "Interactive charts and an evaluation benchmark for self-correction",
    ],
    github: "https://github.com/Chetna2912/QueryMind",
    demo: "https://query-mind-pearl.vercel.app",
    preview: {
      type: "live",
      label: "Application shell available · backend offline",
      note: "The deployed UI loads, but currently reports its PostgreSQL schema as unavailable.",
    },
    details: [
      {
        title: "Problem",
        text: "People who need answers from a database may not know SQL, while unconstrained generated queries can be inaccurate or unsafe.",
      },
      {
        title: "Solution & architecture",
        text: "A React interface sends natural-language questions to a FastAPI agent. FastMCP tools expose table listing, schema inspection, and guarded read-only execution against PostgreSQL; results feed charts and a short written insight.",
      },
      {
        title: "Engineering decisions",
        text: "The agent can retry a failed or empty query up to three times using the error and schema context. Its execution trace streams over Server-Sent Events, making each step visible to the user.",
      },
      {
        title: "Security & reliability",
        text: "The README documents a dedicated read-only database role, SELECT-only and single-statement checks, row-limit injection, and a database statement timeout. CSV ingestion is a separate write path and is called out in the project documentation.",
      },
      {
        title: "Testing & evaluation",
        text: "An evaluation benchmark compares first-attempt results with self-correction. The deployed page was reachable during verification, although its database backend was offline.",
      },
    ],
  },
  {
    id: "caliper",
    featured: true,
    name: "Caliper",
    category: "AI-Powered ML Notebook Diagnostics & Repair Platform",
    categories: [
      "AI & Machine Learning",
      "Full-Stack Development",
      "Data Analytics",
      "MLOps & Developer Tools",
    ],
    description:
      "A diagnostic workbench that profiles notebook data, checks for leakage and validation problems, proposes repairs, and re-executes notebooks in an isolated sandbox.",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "DuckDB",
      "pandas",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "Jupytext",
      "nbclient",
      "pytest",
    ],
    highlights: [
      "Notebook parsing, profiling, and train/test shift checks",
      "Detects leakage risks and repairs machine-learning workflow issues",
      "Sandboxed re-execution with protected tests and provider keys kept out",
    ],
    github: "https://github.com/Chetna2912/Caliper",
    preview: {
      type: "repository",
      label: "Repository preview",
      note: "The documented deployment was unavailable during verification; no application screenshots are published.",
      files: ["frontend/app/page.tsx", "backend/orchestrator.py", "backend/mcp_tools.py", "backend/sandbox_exec.py"],
    },
    details: [
      {
        title: "Problem",
        text: "Notebook results can be misleading when execution order is broken, preprocessing leaks across data splits, or features contain information from after the target outcome.",
      },
      {
        title: "Solution & architecture",
        text: "A Next.js workbench sends notebooks and tabular data to a FastAPI backend. The orchestrator parses notebooks with Jupytext, profiles data with DuckDB, checks validation risks, and produces a repaired notebook.",
      },
      {
        title: "Engineering & safety",
        text: "The repaired notebook is re-executed with nbclient in a sandbox and checked against protected tests. The repository documents removal of provider keys from the sandbox environment and a local isolate fallback.",
      },
      {
        title: "Evaluation",
        text: "The repository includes sabotaged and clean notebook fixtures covering execution-order errors, preprocessing leakage, post-outcome features, and inappropriate shuffled validation.",
      },
    ],
  },
  {
    id: "krishidrishti",
    name: "KrishiDrishti",
    category: "AI-Powered Agricultural Intelligence Platform",
    categories: ["Agentic AI & GenAI", "Full-Stack Development", "Data Analytics"],
    description:
      "A field-focused agriculture workbench for crop contingency, fertilizer planning, hyperlocal weather, and harvest timing, using deterministic agronomic calculations.",
    stack: ["Python", "FastAPI", "Next.js", "H3", "MapLibre GL", "Recharts", "MCP", "Pydantic", "pytest"],
    highlights: [
      "Deterministic engines calculate agronomic recommendations",
      "AI explains guidance and reads Soil Health Card images without calculating inputs",
      "Includes crop contingency, weather, harvest, and chemical verification workflows",
    ],
    github: "https://github.com/Chetna2912/Krishi-Drishti",
    preview: {
      type: "repository",
      label: "Repository preview",
      note: "No deployed application or UI screenshots are published in the repository.",
      files: ["frontend/app/page.tsx", "backend/engines/", "backend/ai/orchestrator.py"],
    },
    details: [
      {
        title: "Problem & solution",
        text: "KrishiDrishti brings plot-specific crop, fertilizer, weather, and harvest workflows into one workbench. Its README identifies Dhanbad (NARP BI-4) as the primary region and includes templates for other agro-climatic zones.",
      },
      {
        title: "Implementation",
        text: "A Next.js frontend and MapLibre map use a FastAPI backend. Deterministic Python engines compute agronomic values; the AI layer normalizes dialect, reads Soil Health Card photos, and phrases responses.",
      },
      {
        title: "Reliability & safety",
        text: "The project documents that AI does not calculate fertilizer quantities, harvest economics, or pesticide legality. Chemical guidance is checked against the CIBRC list; the repository includes a pytest golden-file suite.",
      },
    ],
  },
  {
    id: "sayaa",
    name: "Sayaa",
    category: "AI-Powered Women Safety & Intelligent Navigation Platform",
    categories: ["Agentic AI & GenAI", "Full-Stack Development", "Data Analytics"],
    description:
      "A last-mile walking safety app that compares safer and faster night routes, explains trade-offs, and supports a human-led guardian and emergency workflow.",
    stack: ["Next.js", "React", "TypeScript", "MapLibre GL", "H3", "Turf.js", "MCP", "Anthropic SDK", "Supabase", "Vitest"],
    highlights: [
      "Route scoring uses Safetipin parameters, Bayesian OSM shrinkage, and CVaR₁₅",
      "MCP tools expose route safety, corridor status, and nearby safe havens",
      "Guardian updates do not automatically dispatch emergency services",
    ],
    github: "https://github.com/Chetna2912/Sayaa",
    preview: {
      type: "repository",
      label: "Repository preview",
      note: "No live deployment or application screenshot is published in the repository.",
      files: ["src/app/page.tsx", "src/lib/geo/safety-engine.ts", "mcp/safety-server.ts"],
    },
    details: [
      {
        title: "Problem & solution",
        text: "Sayaa focuses on nighttime last-mile walking by comparing safer and faster routes and showing the risk trade-off along the walk.",
      },
      {
        title: "Implementation",
        text: "The Next.js app uses MapLibre, H3, and Turf for geospatial work. Its route safety engine scores segments; an MCP server exposes route evaluation, corridor status, and nearby safe-haven tools.",
      },
      {
        title: "Safety boundaries",
        text: "The README states that Sayaa does not invent coordinates or dispatch police. Guardian messages and an ERSS readout are prepared for a person to contact emergency services.",
      },
      {
        title: "Privacy & reliability",
        text: "The app supports local fallbacks when provider credentials are absent and documents deletion of trip coordinates when a trip ends.",
      },
    ],
  },
  {
    id: "healthcare-ai",
    name: "Healthcare AI",
    category: "Intelligent Medical Report Analysis & RAG Assistant",
    categories: ["Agentic AI & GenAI", "AI & Machine Learning", "Full-Stack Development"],
    description:
      "A healthcare report explainer that uses OCR and retrieval-grounded generation to turn dense reports into plain-language explanations with source citations.",
    stack: ["Python", "Django", "Django REST Framework", "React", "TypeScript", "Celery", "Redis", "PostgreSQL", "PyMuPDF", "Tesseract OCR", "pytest"],
    highlights: [
      "Extracts text from PDFs, scans, photos, and plain-text reports",
      "RAG explanations cite passages from a curated educational reference library",
      "Includes separate safety checks and account-scoped report access",
    ],
    github: "https://github.com/Chetna2912/Healthcare-AI",
    preview: {
      type: "repository",
      label: "Repository preview",
      note: "The repository's screenshot README contains placeholders only; no application screenshots are included.",
      files: ["frontend/src/features/", "backend/apps/reports/services/pipeline.py", "backend/apps/knowledge/"],
    },
    details: [
      {
        title: "Problem & solution",
        text: "The application helps people understand dense medical reports through report-grounded explanations and follow-up questions rather than free-association by a language model.",
      },
      {
        title: "Implementation",
        text: "A React and TypeScript frontend uses Django REST endpoints. Celery processes report extraction, OCR, structured analysis, retrieval, and explanation; Redis backs the worker and PostgreSQL stores application data.",
      },
      {
        title: "Safety & privacy",
        text: "The explanation pipeline retrieves educational passages and attaches source citations. Safety checks look for diagnostic or medication-instruction language, and report APIs are scoped to the authenticated user.",
      },
      {
        title: "Testing & limitations",
        text: "The default provider is a clearly labeled mock so the pipeline can run without external API keys. The README describes local embeddings as a demonstration, not a production semantic model.",
      },
    ],
  },
  {
    id: "military-readiness",
    name: "Military Readiness Intelligence Dashboard",
    category: "Data Analytics & Full-Stack Dashboard",
    categories: ["Full-Stack Development", "Data Analytics"],
    description:
      "A full-stack dashboard for exploring synthetic readiness, equipment, training, mission, maintenance, logistics, and data-quality records.",
    stack: ["React", "TypeScript", "Vite", "Recharts", "Python", "FastAPI", "Pydantic", "SQLite", "pytest", "Docker"],
    highlights: [
      "Executive overview and unit-level operational readiness views",
      "Data-quality checks and CSV upload/preview workflows",
      "All included data is synthetic and for educational use only",
    ],
    github: "https://github.com/Chetna2912/-Military-Readiness-Intelligence-Dashboard",
    demo: "https://military-readiness-intelligence.onrender.com/",
    preview: {
      type: "live",
      label: "Application preview · synthetic data",
      note: "The dashboard is reachable; the current instance may show empty data until a dataset is loaded.",
    },
    details: [
      {
        title: "Problem & solution",
        text: "The project demonstrates how readiness, personnel, equipment, training, missions, incidents, logistics, alerts, and data quality can be explored in one dashboard using synthetic records.",
      },
      {
        title: "Architecture",
        text: "A React, TypeScript, and Recharts frontend calls a FastAPI backend backed by SQLite. Docker is included for deployment.",
      },
      {
        title: "Data quality",
        text: "The upload workflow previews and validates CSV data, checks duplicate or blank primary keys, and supports append/upsert or replace modes.",
      },
      {
        title: "Important limitation",
        text: "The repository explicitly describes this as an educational portfolio application using fictitious data, not an operational military system or a tool for real-world command, targeting, personnel, or security decisions.",
      },
    ],
  },
];

const projectOrder = [
  "agentops",
  "querymind",
  "ai-risk-manager",
  "caliper",
  "krishidrishti",
  "sayaa",
  "healthcare-ai",
  "military-readiness",
];

export const projects = projectEntries.sort(
  (first, second) => projectOrder.indexOf(first.id) - projectOrder.indexOf(second.id),
);

export const experience = [
  {
    id: "wurkbook-internship",
    role: "Full Stack Development Intern",
    org: "Wurkbook Technologies",
    location: "Kota, India",
    period: "January 2026 – March 2026",
    technologies: ["Angular", "Laravel", "REST APIs", "Jira", "Agile", "Software Testing"],
    points: [
      "Worked across 3+ projects, delivering websites end to end and building features for a live production application with Angular and Laravel.",
      "Integrated REST APIs and implemented communication workflows between the frontend and Laravel services.",
      "Automated email notifications by integrating email services into backend workflows.",
      "Owned testing, debugging, and deployment tasks across the software development lifecycle; tracked delivery in Jira.",
    ],
  },
];

export const education = [
  {
    institution: "Indian Institute of Technology, Madras",
    qualification: "Bachelor of Science (B.S.)",
    field: "Data Science and Applications",
  },
  {
    institution: "Kendriya Vidyalaya CTPP Chhabra, Rajasthan",
    qualification: "Senior Secondary Education",
  },
];

export const certifications = [
  {
    name: "SQL (Advanced)",
    platform: "HackerRank",
    url: "https://www.hackerrank.com/certificates/0c1a976c00cb",
    linkLabel: "View certificate",
  },
  {
    name: "Generative AI for Beginners",
    platform: "Simplilearn",
    url: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI0NzE1IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA5NTgyNTBfMTEzMDkzMDNfMTc5MzE4OTc3NzQ5NC5wbmciLCJ1c2VybmFtZSI6IkNoZXRuYSBOYWdhciJ9&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F7721%2FGenerative-AI-for-Beginners%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1643983742835076952&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVLwo0qnL0TqtwMk%2ByrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwCGgQ4TQQAAAA%3D%3D",
    linkLabel: "View certificate",
  },
  {
    name: "Introduction to Artificial Intelligence",
    platform: "Simplilearn",
    url: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI5MzIiLCJjZXJ0aWZpY2F0ZV91cmwiOiJodHRwczpcL1wvY2VydGlmaWNhdGVzLnNpbXBsaWNkbi5uZXRcL3NoYXJlXC8xMDk1NzQ4MF8xMTMwOTMwM18xNzkzMTc5NzA5MTAwLnBuZyIsInVzZXJuYW1lIjoiQ2hldG5hIE5hZ2FyIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F3667%2FIntroduction-to-Artificial-Intelligence%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1643983742835076952&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVdw1JzCtJT89xMk%2ByrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwBA%2FcL6QQAAAA%3D%3D",
    linkLabel: "View certificate",
  },
  {
    name: "Software Engineer Intern",
    platform: "HackerRank",
    url: "https://www.hackerrank.com/certificates/012c0a93558e",
    linkLabel: "View certificate",
  },
  {
    name: "Python",
    platform: "HackerRank",
    url: "https://www.hackerrank.com/certificates/65090a8b51a3",
    linkLabel: "View certificate",
  },
];

export const achievements = [
  { value: "350+", label: "LeetCode problems solved" },
  { value: "3+", label: "Internship projects delivered" },
];
