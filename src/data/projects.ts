/**
 * =======================================================================
 * HOW TO ADD YOUR OWN PROJECTS:
 * =======================================================================
 * Simply edit or duplicate the objects in the `projects` array below.
 * Each project will automatically appear in your portfolio's interactive
 * 3D Stacked Card Deck. When visitors click or swipe, the active card
 * pops forward with full details and direct links.
 * =======================================================================
 */

export interface Project {
  number: string;        // e.g. "01", "02", "03", "04"
  title: string;         // Project Title
  category: string;      // Category or type (e.g. "Full-Stack App", "Mobile App", "Shopify Store")
  year: string;          // Year built (e.g. "2026")
  badge?: string;        // Status badge (e.g. "(Live Demo)", "(Open Source)")
  description: string;   // 1-2 sentence description of what you built
  tags: string[];        // Tech stack tags (e.g. ["Next.js", "TypeScript", "Tailwind"])
  accentColor: string;   // Hex color for card accent (e.g. "#7fa8ff")
  highlight: string;     // Key metric or achievement (e.g. "120k queries/sec")
  githubUrl?: string;    // GitHub repository link
  liveUrl?: string;      // Live deployed URL
}

export const projects: Project[] = [
  {
    number: "01",
    title: "DevPulse Analytics",
    category: "Full-Stack Web Application",
    year: "2026",
    badge: "(Live Production)",
    description: "High-throughput developer telemetry and observability engine with real-time streaming dashboards and automated anomaly alerts.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "ClickHouse"],
    accentColor: "#7fa8ff",
    highlight: "120k events/sec • Sub-second queries",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "02",
    title: "DocuCraft Engine",
    category: "Technical Documentation Platform",
    year: "2025",
    badge: "(Open Source)",
    description: "Lightning-fast documentation platform rendering multi-branch Markdown with instantaneous client-side full-text search.",
    tags: ["React 19", "Markdown", "WebAssembly", "Tailwind CSS"],
    accentColor: "#6fdc8c",
    highlight: "< 14ms instant query index",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "03",
    title: "FlowTask Studio",
    category: "Spatial Workspace & Canvas",
    year: "2025",
    badge: "(Live Beta)",
    description: "Infinite spatial task management canvas for engineering teams with CRDT-based real-time multiplayer synchronization.",
    tags: ["Next.js", "WebSockets", "CRDTs", "Motion"],
    accentColor: "#ff9f43",
    highlight: "60fps canvas sync • Offline replication",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    number: "04",
    title: "Krypton Design System",
    category: "Component Architecture",
    year: "2024",
    badge: "(v2.4 Release)",
    description: "Accessible, token-driven component architecture with strict TypeScript definitions and automated visual regression testing.",
    tags: ["Design System", "Storybook", "TypeScript", "Tokens"],
    accentColor: "#c4a760",
    highlight: "48 accessible components • Zero runtime overhead",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];
