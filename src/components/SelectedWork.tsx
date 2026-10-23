"use client";

import { useState } from "react";
import { ArrowUpRight, ExternalLink, Terminal, Activity, Layers, Palette } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects } from "@/data/projects";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Header Eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-6 mb-12">
        <h2 className="text-sm font-semibold tracking-wider uppercase text-[var(--color-text)]">
          Selected work ({String(projects.length).padStart(2, "0")})
        </h2>
        <div className="flex items-center gap-6">
          <span className="text-[var(--color-label)]">2024 — 2026</span>
        </div>
      </div>

      {/* 2-Column Split Layout (List on Left, Sticky Dock on Right) */}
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
                  isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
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
                  <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--color-text)] group-hover:translate-x-3 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className={`w-6 h-6 transition-all duration-300 flex-shrink-0 ${
                      isActive
                        ? "text-[var(--color-accent)] translate-x-1 -translate-y-1"
                        : "text-[var(--color-label)] group-hover:text-[var(--color-text)] group-hover:translate-x-1 group-hover:-translate-y-1"
                    }`}
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="text-[var(--color-muted)]">{project.category}</span>
                  {project.badge && (
                    <span className="text-[var(--color-accent)]">{project.badge}</span>
                  )}
                  <span className="hidden sm:inline text-zinc-700">|</span>
                  <span className="hidden sm:inline text-zinc-500">{project.metric}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Sticky Floating Media Dock */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 mt-6 lg:mt-0">
          <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] rounded-xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between shadow-2xl transition-all duration-500 min-h-[460px]">
            {/* Dock Header */}
            <div>
              <div className="flex items-center justify-between eyebrow pb-4 hairline-b">
                <span>({active.number} / {String(projects.length).padStart(2, "0")})</span>
                <span className="text-[var(--color-accent)]">{active.platform}</span>
              </div>

              {/* Mockup UI Window */}
              <div className="mt-6 rounded-lg border border-[var(--color-hairline)] bg-[#0d0d0e] p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/80" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase">
                    preview://{active.title.toLowerCase().replace(/\s+/g, "-")}
                  </span>
                </div>

                {/* Dynamic Screen Mockup Content */}
                <div className="py-4 space-y-4">
                  {active.number === "01" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <Activity className="w-4 h-4" />
                        <span>Real-time Stream: Active</span>
                      </div>
                      <div className="h-20 bg-zinc-900 rounded p-3 flex items-end gap-1.5">
                        <div className="w-1/6 bg-sky-500/40 h-[40%] rounded-t" />
                        <div className="w-1/6 bg-sky-500/60 h-[65%] rounded-t" />
                        <div className="w-1/6 bg-sky-500/80 h-[85%] rounded-t" />
                        <div className="w-1/6 bg-sky-500/50 h-[50%] rounded-t" />
                        <div className="w-1/6 bg-sky-500/90 h-[95%] rounded-t" />
                        <div className="w-1/6 bg-sky-400 h-[75%] rounded-t" />
                      </div>
                      <p className="text-zinc-400 text-[11px]">{active.metric}</p>
                    </div>
                  )}

                  {active.number === "02" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <Terminal className="w-4 h-4" />
                        <span>Query Execution: 12.4ms</span>
                      </div>
                      <div className="bg-zinc-900 p-3 rounded font-mono text-[11px] text-zinc-300 space-y-1">
                        <p className="text-zinc-500">// instant markdown search index</p>
                        <p><span className="text-purple-400">const</span> index = <span className="text-blue-400">await</span> engine.query(&quot;nextjs&quot;);</p>
                        <p className="text-emerald-400">✓ 42 matches in 14ms</p>
                      </div>
                    </div>
                  )}

                  {active.number === "03" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Layers className="w-4 h-4" />
                        <span>Spatial CRDT Sync: Connected</span>
                      </div>
                      <div className="h-20 border border-dashed border-zinc-800 rounded p-3 flex items-center justify-around">
                        <span className="px-2.5 py-1 bg-zinc-800 rounded text-zinc-200 text-[10px]">Node Alpha</span>
                        <span className="text-zinc-600">⇄</span>
                        <span className="px-2.5 py-1 bg-sky-950 border border-sky-800 rounded text-sky-300 text-[10px]">Node Beta</span>
                      </div>
                    </div>
                  )}

                  {active.number === "04" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-sky-400">
                        <Palette className="w-4 h-4" />
                        <span>Token Engine: 48 Components</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 pt-1">
                        <div className="h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] text-zinc-400">Button</div>
                        <div className="h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] text-zinc-400">Badge</div>
                        <div className="h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] text-zinc-400">Dialog</div>
                        <div className="h-8 bg-zinc-800 rounded flex items-center justify-center text-[10px] text-zinc-400">Card</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Description */}
              <p className="mt-5 text-sm text-[var(--color-muted)] leading-relaxed">
                {active.description}
              </p>
            </div>

            {/* Dock Bottom Tags & Direct Links */}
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
                    <span>View project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
