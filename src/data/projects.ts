export interface Project {
  number: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "DevPulse Analytics",
    category: "Real-time Metrics & Observability",
    year: "2026",
    description: "High-throughput developer analytics engine with sub-second querying, telemetry pipelines, and custom dashboards.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "ClickHouse"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    number: "02",
    title: "DocuCraft Engine",
    category: "Technical Documentation System",
    year: "2025",
    description: "Ultra-fast technical docs platform rendering multi-branch Markdown with instantaneous client-side search.",
    tags: ["React", "TypeScript", "Markdown", "Algolia"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    number: "03",
    title: "FlowTask Studio",
    category: "Workflow & Project Canvas",
    year: "2025",
    description: "Spatial task management canvas built for asynchronous design and engineering teams with offline replication.",
    tags: ["Next.js", "WebSockets", "CRDTs", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    number: "04",
    title: "Krypton Design System",
    category: "Component Library & Tokens",
    year: "2024",
    description: "Accessible, token-driven component architecture with strict TypeScript definitions and automated visual regression testing.",
    tags: ["Design System", "Storybook", "TypeScript"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
  },
];
