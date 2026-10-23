"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, ExternalLink, ChevronLeft, ChevronRight, Activity, Terminal, Layers, Palette } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects } from "@/data/projects";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = projects.length;

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    // Swipe threshold
    if (diff > 50) {
      nextProject();
    } else if (diff < -50) {
      prevProject();
    }
    touchStartX.current = null;
  };

  const activeProject = projects[activeIndex];

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Eyebrow Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-6 mb-12">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text)]">
            Selected work ({String(total).padStart(2, "0")})
          </h2>
          <span className="text-zinc-600">/</span>
          <span className="text-[var(--color-label)]">Swipe or click cards to bring forward</span>
        </div>

        {/* Swipe / Navigation Controls */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--color-muted)] mr-2">
            ({String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")})
          </span>
          <button
            onClick={prevProject}
            className="p-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] transition-all duration-200 cursor-pointer text-zinc-300"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextProject}
            className="p-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] transition-all duration-200 cursor-pointer text-zinc-300"
            aria-label="Next project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Select Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 hairline-b">
        {projects.map((proj, idx) => {
          const isSelected = activeIndex === idx;
          return (
            <button
              key={proj.number}
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? "bg-[var(--color-text)] text-[var(--color-bg)] font-semibold shadow-lg"
                  : "border border-[var(--color-hairline)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-hairline-strong)]"
              }`}
            >
              <span className={isSelected ? "text-[var(--color-accent)] font-bold" : "text-zinc-500"}>
                {proj.number}
              </span>
              <span>{proj.title}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Stacked Card Deck Container */}
      <div
        className="relative w-full min-h-[580px] sm:min-h-[620px] flex justify-center items-start pt-4 perspective-[1200px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {projects.map((project, idx) => {
          // Calculate stack offset relative to active card
          const stackOffset = (idx - activeIndex + total) % total;

          // Compute styles based on stack depth
          let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
          let opacity = 1;
          let zIndex = 40;
          let pointerEvents: "auto" | "none" = "auto";

          if (stackOffset === 0) {
            // Active Front Card
            transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            opacity = 1;
            zIndex = 40;
          } else if (stackOffset === 1) {
            // First Behind
            transform = "translate3d(0, 32px, -50px) scale(0.95) rotate(1.2deg)";
            opacity = 0.65;
            zIndex = 30;
          } else if (stackOffset === 2) {
            // Second Behind
            transform = "translate3d(0, 64px, -100px) scale(0.90) rotate(-1.2deg)";
            opacity = 0.4;
            zIndex = 20;
          } else {
            // Further back
            transform = "translate3d(0, 96px, -150px) scale(0.85) rotate(0deg)";
            opacity = 0.18;
            zIndex = 10;
          }

          const isFront = stackOffset === 0;

          return (
            <div
              key={project.number}
              onClick={() => !isFront && setActiveIndex(idx)}
              className={`absolute top-0 w-full max-w-4xl border border-[var(--color-hairline)] bg-[#141312] rounded-2xl p-6 sm:p-10 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ${
                isFront ? "cursor-default" : "cursor-pointer hover:border-[var(--color-hairline-strong)] hover:opacity-85"
              }`}
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents,
              }}
            >
              {/* Card Window Top */}
              <div className="flex items-center justify-between eyebrow pb-5 hairline-b text-zinc-400">
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span className="font-bold text-[var(--color-text)]">
                    {project.number} // {project.category}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-zinc-500">{project.year}</span>
                  {project.badge && (
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-medium"
                      style={{
                        backgroundColor: `${project.accentColor}22`,
                        color: project.accentColor,
                        border: `1px solid ${project.accentColor}44`,
                      }}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Card Title & Headline */}
              <div className="pt-6 sm:pt-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="font-mono text-xs text-[var(--color-accent)] whitespace-nowrap bg-[var(--color-surface)] px-3 py-1.5 rounded-md border border-[var(--color-hairline)] self-start md:self-auto">
                  {project.highlight}
                </div>
              </div>

              {/* Rich Visual Mockup Container (Interactive window from reference) */}
              <div className="mt-8 rounded-xl border border-[var(--color-hairline)] bg-[#0a0a0b] p-5 sm:p-6 overflow-hidden">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80 text-[11px] font-mono text-zinc-500">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="ml-2 text-zinc-400">
                      https://{project.title.toLowerCase().replace(/\s+/g, "")}.app
                    </span>
                  </div>
                  <span className="text-emerald-400 font-medium">● 200 OK</span>
                </div>

                {/* Internal UI Simulation for Project */}
                <div className="py-6 sm:py-8 space-y-4">
                  {project.number === "01" && (
                    <div className="space-y-4 font-mono">
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span className="flex items-center gap-2 text-sky-400">
                          <Activity className="w-4 h-4" /> Live Ingestion Stream
                        </span>
                        <span className="text-zinc-500">Node Cluster: us-east-1</span>
                      </div>
                      <div className="h-28 bg-[#111113] rounded-lg p-4 flex items-end gap-2 border border-zinc-800/60">
                        <div className="w-1/8 bg-sky-500/30 h-[35%] rounded-t" />
                        <div className="w-1/8 bg-sky-500/50 h-[60%] rounded-t" />
                        <div className="w-1/8 bg-sky-500/70 h-[80%] rounded-t" />
                        <div className="w-1/8 bg-sky-500/40 h-[45%] rounded-t" />
                        <div className="w-1/8 bg-sky-500/90 h-[95%] rounded-t" />
                        <div className="w-1/8 bg-sky-400 h-[70%] rounded-t" />
                        <div className="w-1/8 bg-sky-300 h-[85%] rounded-t" />
                        <div className="w-1/8 bg-sky-400 h-[90%] rounded-t" />
                      </div>
                    </div>
                  )}

                  {project.number === "02" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <Terminal className="w-4 h-4" /> Instant Markdown Parser
                      </div>
                      <div className="bg-[#111113] p-4 rounded-lg border border-zinc-800/60 space-y-1.5 text-zinc-300">
                        <p className="text-zinc-500">// Indexing 84 technical articles in memory</p>
                        <p><span className="text-purple-400">const</span> results = <span className="text-sky-400">await</span> docuCraft.search(&quot;Next.js 16&quot;);</p>
                        <p className="text-emerald-400 font-semibold">✓ 18 articles indexed in 11.2ms [Zero Latency]</p>
                      </div>
                    </div>
                  )}

                  {project.number === "03" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Layers className="w-4 h-4" /> Spatial CRDT Synchronization
                      </div>
                      <div className="h-28 bg-[#111113] border border-dashed border-zinc-800 rounded-lg p-4 flex items-center justify-around">
                        <div className="px-3 py-1.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-200">
                          Workspace Node A
                        </div>
                        <span className="text-amber-400 text-sm">⇄ Realtime CRDT ⇄</span>
                        <div className="px-3 py-1.5 rounded bg-amber-950/60 border border-amber-700/60 text-amber-300">
                          Workspace Node B
                        </div>
                      </div>
                    </div>
                  )}

                  {project.number === "04" && (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2 text-sky-400">
                        <Palette className="w-4 h-4" /> 48 Design Tokens &amp; Atoms
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                        <div className="p-3 bg-zinc-800/70 border border-zinc-700 rounded text-center text-zinc-200">Button Primary</div>
                        <div className="p-3 bg-zinc-800/70 border border-zinc-700 rounded text-center text-zinc-200">Dialog Modal</div>
                        <div className="p-3 bg-zinc-800/70 border border-zinc-700 rounded text-center text-zinc-200">Slider Token</div>
                        <div className="p-3 bg-zinc-800/70 border border-zinc-700 rounded text-center text-zinc-200">Card View</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer: Tech Tags & Direct Action Links */}
              <div className="pt-6 mt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-hairline)] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full border border-[var(--color-hairline)] text-[var(--color-label)] hover:text-white hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface)] transition-all"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-white text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300"
                    >
                      <span>Explore Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Swipe cue indicator underneath cards */}
      <div className="mt-8 flex items-center justify-center gap-2 eyebrow text-zinc-500">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-ping" />
        <span>Click on cards in the stack or swipe left/right to cycle</span>
      </div>
    </section>
  );
}
