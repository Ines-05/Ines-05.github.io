export interface Project {
  number: string;
  title: string;
  category: string;
  platform: string;
  year: string;
  badge?: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  accent: string;
  metric: string;
}

export interface UpCloseItem {
  number: string;
  title: string;
  category: string;
  tag: string;
  previewType: "code" | "metrics" | "canvas" | "system";
  metricValue: string;
  metricLabel: string;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "DevPulse Analytics",
    category: "Observability Platform",
    platform: "Web & Telemetry Engine",
    year: "2026",
    badge: "(Live Production)",
    description: "High-throughput developer telemetry and performance tracking platform with sub-second querying and streaming dashboards.",
    tags: ["Next.js 16", "TypeScript", "ClickHouse", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    accent: "#7fa8ff",
    metric: "120k ops/sec throughput",
  },
  {
    number: "02",
    title: "DocuCraft Engine",
    category: "Technical Documentation",
    platform: "Content & Markdown Engine",
    year: "2025",
    badge: "(Open Source)",
    description: "Multi-branch technical documentation platform rendering Markdown and MDX with instant client-side full-text search.",
    tags: ["React 19", "TypeScript", "Markdown", "WebAssembly"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    accent: "#6fdc8c",
    metric: "< 14ms instant search",
  },
  {
    number: "03",
    title: "FlowTask Studio",
    category: "Spatial Workspace",
    platform: "Canvas & Real-Time Sync",
    year: "2025",
    badge: "(Live Beta)",
    description: "Spatial task management canvas built for asynchronous engineering teams with CRDT-based offline persistence.",
    tags: ["Next.js", "WebSockets", "CRDTs", "Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    accent: "#ff9f43",
    metric: "60fps canvas interaction",
  },
  {
    number: "04",
    title: "Krypton Design System",
    category: "Component Architecture",
    platform: "Design Tokens & React",
    year: "2024",
    badge: "(v2.4 Release)",
    description: "Accessible, token-driven component architecture with strict TypeScript definitions and automated visual regression testing.",
    tags: ["Design Systems", "Storybook", "TypeScript", "Tokens"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    accent: "#c4a760",
    metric: "48 accessible components",
  },
];

export const upCloseItems: UpCloseItem[] = [
  {
    number: "01",
    title: "DevPulse Telemetry",
    category: "Real-time Metrics",
    tag: "Streaming",
    previewType: "metrics",
    metricValue: "99.98%",
    metricLabel: "Uptime SLA",
  },
  {
    number: "02",
    title: "DocuCraft Search",
    category: "Wasm Query Engine",
    tag: "Indexing",
    previewType: "code",
    metricValue: "14ms",
    metricLabel: "Full-text query",
  },
  {
    number: "03",
    title: "FlowTask Canvas",
    category: "Spatial View",
    tag: "CRDT Sync",
    previewType: "canvas",
    metricValue: "60 FPS",
    metricLabel: "Smooth inertia",
  },
  {
    number: "04",
    title: "Krypton Tokens",
    category: "Design System",
    tag: "Tokens",
    previewType: "system",
    metricValue: "100%",
    metricLabel: "Type-safe tokens",
  },
];
