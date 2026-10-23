"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Eyebrow Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-6 mb-12">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text)]">
            Selected work ({String(total).padStart(2, "0")})
          </h2>
          <span className="text-[var(--color-hairline-strong)]">/</span>
          <span className="text-[var(--color-label)]">Swipe or click a card to bring it forward</span>
        </div>

        {/* Swipe / Navigation Controls */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[var(--color-muted)] mr-2">
            ({String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")})
          </span>
          <button
            onClick={prevProject}
            className="p-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] transition-all duration-200 cursor-pointer text-[var(--color-muted)]"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextProject}
            className="p-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] transition-all duration-200 cursor-pointer text-[var(--color-muted)]"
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
                  ? "bg-[var(--color-text)] text-[var(--color-bg)] font-semibold shadow-sm"
                  : "border border-[var(--color-hairline)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-hairline-strong)]"
              }`}
            >
              <span className={isSelected ? "text-[var(--color-accent)] font-bold" : "text-[var(--color-subtle)]"}>
                {proj.number}
              </span>
              <span>{proj.title}</span>
            </button>
          );
        })}
      </div>

      {/* Swipeable Stacked Card Deck */}
      <div
        className="relative w-full min-h-[600px] sm:min-h-[560px] flex justify-center items-start pt-4 perspective-[1200px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {projects.map((project, idx) => {
          // Calculate stack offset relative to active card
          const stackOffset = (idx - activeIndex + total) % total;

          let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
          let opacity = 1;
          let zIndex = 40;

          if (stackOffset === 0) {
            transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            opacity = 1;
            zIndex = 40;
          } else if (stackOffset === 1) {
            transform = "translate3d(0, 28px, -50px) scale(0.96) rotate(1.1deg)";
            opacity = 0.75;
            zIndex = 30;
          } else if (stackOffset === 2) {
            transform = "translate3d(0, 54px, -100px) scale(0.92) rotate(-1.1deg)";
            opacity = 0.5;
            zIndex = 20;
          } else {
            transform = "translate3d(0, 80px, -150px) scale(0.88) rotate(0deg)";
            opacity = 0.25;
            zIndex = 10;
          }

          const isFront = stackOffset === 0;

          return (
            <div
              key={project.number}
              onClick={() => !isFront && setActiveIndex(idx)}
              className={`absolute top-0 w-full max-w-4xl border border-[var(--color-hairline)] bg-[var(--color-surface)] rounded-2xl p-6 sm:p-10 shadow-[0_30px_60px_-20px_rgba(24,26,22,0.18)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ${
                isFront ? "cursor-default" : "cursor-pointer hover:border-[var(--color-hairline-strong)] hover:opacity-90"
              }`}
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents: isFront ? "auto" : "auto",
              }}
            >
              {/* Card Window Top */}
              <div className="flex items-center justify-between eyebrow pb-5 hairline-b text-[var(--color-subtle)]">
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span className="font-semibold text-[var(--color-text)]">
                    {project.number} {"//"} {project.category}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span>{project.year}</span>
                  {project.badge && (
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-medium"
                      style={{
                        backgroundColor: `${project.accentColor}1a`,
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
                  <h3 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Impact Panel — accent-tinted, replaces fake UI chrome */}
              <div
                className="mt-8 rounded-xl border p-6 sm:p-8 flex flex-col gap-2"
                style={{
                  backgroundColor: `${project.accentColor}0f`,
                  borderColor: `${project.accentColor}33`,
                }}
              >
                <span
                  className="eyebrow font-semibold"
                  style={{ color: project.accentColor }}
                >
                  Impact
                </span>
                <span className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
                  {project.highlight}
                </span>
              </div>

              {/* Card Footer: Tech Tags & Direct Action Links */}
              <div className="pt-6 mt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-hairline)] text-[var(--color-muted)]"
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
                      className="p-2.5 rounded-full border border-[var(--color-hairline)] text-[var(--color-label)] hover:text-[var(--color-text)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-bg)] transition-all"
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
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Swipe cue indicator underneath cards */}
      <div className="mt-8 flex items-center justify-center gap-2 eyebrow text-[var(--color-subtle)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
        <span>Click a card in the stack or swipe left/right to cycle</span>
      </div>
    </section>
  );
}
