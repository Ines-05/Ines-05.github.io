/**
 * =======================================================================
 * HOW TO ADD YOUR OWN PROJECTS:
 * =======================================================================
 * Replace the entries below with your real work. Each project appears as
 * a card in the swipeable stacked deck on the homepage — swipe or click a
 * card behind the top one to bring it forward. The four starter entries
 * are placeholders shaped around healthcare AI and responsible AI themes;
 * swap in your actual projects, metrics, and links.
 * =======================================================================
 */

export interface Project {
  number: string;        // e.g. "01", "02", "03", "04"
  title: string;         // Project Title
  category: string;      // Category or type (e.g. "Clinical Decision Support")
  year: string;          // Year built (e.g. "2026")
  badge?: string;        // Status badge (e.g. "(Pilot)", "(Open Source)")
  description: string;   // 1-2 sentence description of what you built
  tags: string[];        // Tech / method tags
  accentColor: string;   // Hex color for card accent
  highlight: string;     // Key metric or achievement
  githubUrl?: string;    // GitHub repository link
  liveUrl?: string;      // Live deployed URL
}

export const projects: Project[] = [
  {
    number: "01",
    title: "Triage Copilot",
    category: "Clinical Decision Support",
    year: "2026",
    badge: "(Pilot Program)",
    description:
      "An assistant that helps intake nurses prioritize patients from vitals and free-text notes, with every recommendation shown alongside the reasoning behind it.",
    tags: ["Clinical NLP", "Python", "FastAPI", "Explainable AI"],
    accentColor: "#1f6f5c",
    highlight: "38% faster triage · every call explained",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "02",
    title: "Bias Audit Toolkit",
    category: "Responsible AI Tooling",
    year: "2025",
    badge: "(Open Source)",
    description:
      "A lightweight library that audits classification models for demographic bias before they reach production, with plain-language reports a non-technical reviewer can act on.",
    tags: ["Fairness Metrics", "Python", "Model Auditing"],
    accentColor: "#c1583b",
    highlight: "12 fairness metrics · reports anyone can read",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "03",
    title: "CareNotes Summarizer",
    category: "Healthcare NLP",
    year: "2025",
    badge: "(Research Prototype)",
    description:
      "Condenses long clinical visit histories into structured, reviewable briefs for physicians, with hallucination checks run against the source record.",
    tags: ["LLMs", "Retrieval", "Clinical Data"],
    accentColor: "#b08a3e",
    highlight: "Chart review time cut in half",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "04",
    title: "Model Cards, Automated",
    category: "AI Governance",
    year: "2024",
    badge: "(Internal Tool)",
    description:
      "Generates standardized model documentation — intended use, limitations, evaluation results — directly from a model's training and test pipeline.",
    tags: ["MLOps", "Documentation", "Governance"],
    accentColor: "#3c6e91",
    highlight: "Zero manual documentation lag",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];
