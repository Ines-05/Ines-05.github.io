"use client";

import { useState } from "react";

interface SkillItem {
  name: string;
  category: "Frontend" | "Backend" | "Motion & UX" | "Cloud & DevOps";
  level: string;
}

const skillsData: SkillItem[] = [
  // Frontend
  { name: "Next.js 16 (App Router)", category: "Frontend", level: "Production SSR" },
  { name: "React 19", category: "Frontend", level: "Server Components" },
  { name: "TypeScript", category: "Frontend", level: "Strict typing" },
  { name: "Tailwind CSS", category: "Frontend", level: "Design Tokens" },
  { name: "State Architecture", category: "Frontend", level: "Zustand / Redux" },

  // Backend
  { name: "Node.js & Bun", category: "Backend", level: "Async Runtimes" },
  { name: "PostgreSQL", category: "Backend", level: "Relational Schemas" },
  { name: "REST & GraphQL", category: "Backend", level: "Contract-first APIs" },
  { name: "Prisma & Drizzle", category: "Backend", level: "Type-safe ORMs" },
  { name: "Redis", category: "Backend", level: "Caching & Pub/Sub" },

  // Motion & UX
  { name: "Lenis", category: "Motion & UX", level: "Inertia Scrolling" },
  { name: "Framer Motion", category: "Motion & UX", level: "Physics & Layout" },
  { name: "GSAP / Canvas", category: "Motion & UX", level: "60fps Render" },
  { name: "Responsive Systems", category: "Motion & UX", level: "Mobile-first" },

  // Cloud & DevOps
  { name: "GitHub Actions", category: "Cloud & DevOps", level: "Automated CI/CD" },
  { name: "Docker", category: "Cloud & DevOps", level: "Containerization" },
  { name: "GitHub Pages / Vercel", category: "Cloud & DevOps", level: "Edge Hosting" },
  { name: "Performance Audit", category: "Cloud & DevOps", level: "Core Web Vitals" },
];

const categories = ["All", "Frontend", "Backend", "Motion & UX", "Cloud & DevOps"] as const;

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="stack" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 eyebrow hairline-b pb-6 mb-10">
        <div>
          <span className="text-[var(--color-accent)] font-semibold mb-2 block">
            ● 02 // Core Capabilities
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)] uppercase">
            Technical Stack
          </h2>
        </div>

        {/* Minimalist Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-[var(--color-text)] text-[var(--color-bg)] font-semibold"
                  : "border border-[var(--color-hairline)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-hairline-strong)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Architectural Ledger Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="group border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[#1f1e1c] p-4 rounded-lg flex items-center justify-between transition-all duration-200 hover:border-[var(--color-accent)]/50"
          >
            <div>
              <div className="text-sm font-semibold text-[var(--color-text)] group-hover:text-white transition-colors">
                {skill.name}
              </div>
              <div className="text-[11px] font-mono text-[var(--color-label)] mt-0.5">
                {skill.category}
              </div>
            </div>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[var(--color-hairline)] bg-[var(--color-bg)] text-[var(--color-accent)] whitespace-nowrap">
              {skill.level}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
