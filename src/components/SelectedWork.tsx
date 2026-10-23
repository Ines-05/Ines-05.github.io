"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects } from "@/data/projects";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex] || projects[0];

  return (
    <section id="work" className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Header Eyebrow */}
      <div className="flex items-center justify-between eyebrow hairline-b pb-6 mb-12">
        <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text)]">
          Selected work ({String(projects.length).padStart(2, "0")})
        </h2>
        <span className="text-[var(--color-label)]">Edit in src/data/projects.ts</span>
      </div>

      {/* 2-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left Column: Interactive Project Rows */}
        <div className="lg:col-span-7 flex flex-col divide-y divide-[var(--color-hairline)]">
          {projects.map((project, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={project.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group py-8 sm:py-10 transition-all duration-300 cursor-pointer ${
                  isActive ? "opacity-100" : "opacity-55 hover:opacity-100"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <span className="font-mono text-xs text-[var(--color-label)] group-hover:text-[var(--color-accent)] transition-colors">
                    {project.number}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-label)]">
                    {project.year}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)] group-hover:translate-x-2 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className={`w-5 h-5 transition-all duration-300 flex-shrink-0 ${
                      isActive
                        ? "text-[var(--color-accent)] translate-x-1 -translate-y-1"
                        : "text-[var(--color-label)] group-hover:text-[var(--color-text)]"
                    }`}
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="text-[var(--color-muted)]">{project.category}</span>
                  {project.badge && (
                    <span className="text-[var(--color-accent)]">{project.badge}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Sticky Media Dock Preview */}
        {active && (
          <div className="lg:col-span-5 lg:sticky lg:top-24 mt-6 lg:mt-0">
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] rounded-xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 min-h-[420px]">
              <div>
                <div className="flex items-center justify-between eyebrow pb-4 hairline-b">
                  <span>({active.number} / {String(projects.length).padStart(2, "0")})</span>
                  <span className="text-[var(--color-accent)]">{active.category}</span>
                </div>

                {/* Branded Card Window */}
                <div className="mt-6 rounded-lg border border-[var(--color-hairline)] bg-[#0d0d0e] p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                    <span className="font-mono text-[11px] text-zinc-500 uppercase">
                      project://{active.title.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">
                      {active.badge || "Live"}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold tracking-tight text-[var(--color-text)] pt-2">
                    {active.title}
                  </h4>

                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {active.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tags & External Links */}
              <div className="pt-6 mt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--color-bg)] border border-[var(--color-hairline)] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {active.githubUrl && (
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded border border-[var(--color-hairline)] text-[var(--color-label)] hover:text-white hover:border-[var(--color-hairline-strong)] transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-white text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                    >
                      <span>Explore</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
