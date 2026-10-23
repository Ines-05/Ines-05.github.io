/**
 * =======================================================================
 * HOW TO ADD YOUR OWN PROJECTS:
 * =======================================================================
 * Simply edit or duplicate the objects inside the `projects` array below.
 * Each project will automatically appear in your portfolio's Selected Work
 * section, complete with interactive preview dock and direct links.
 * =======================================================================
 */

export interface Project {
  number: string;        // e.g. "01", "02", "03"
  title: string;         // Name of your project
  category: string;      // e.g. "Web Application", "Mobile App", "Open Source"
  year: string;          // e.g. "2026"
  badge?: string;        // Optional status, e.g. "(Live Demo)", "(In Development)"
  description: string;   // 1-2 sentences describing what you built
  tags: string[];        // Array of technologies, e.g. ["Next.js", "TypeScript", "Tailwind"]
  githubUrl?: string;    // Optional: link to your GitHub repo (or leave undefined)
  liveUrl?: string;      // Optional: link to your live deployed site
}

export const projects: Project[] = [
  {
    number: "01",
    title: "My Featured Project",
    category: "Full-Stack Web Application",
    year: "2026",
    badge: "(Live Production)",
    description: "Replace this with your project description. Explain what problem it solves, what you engineered, and the results.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    githubUrl: "https://github.com/your-username/your-repo",
    liveUrl: "https://your-live-demo.com",
  },
  {
    number: "02",
    title: "Second Project Showcase",
    category: "API & Backend Platform",
    year: "2025",
    badge: "(Open Source)",
    description: "Describe your second project here. Highlight key technical achievements, performance benchmarks, or design decisions.",
    tags: ["React", "Node.js", "Docker", "REST API"],
    githubUrl: "https://github.com/your-username/your-second-repo",
    liveUrl: "https://your-second-project.com",
  },
];
