"use client";

import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Activity,
  ShieldAlert,
  FileText,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects, type Project } from "@/data/projects";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const didDrag = useRef(false);
  const dragXRef = useRef(0);

  const total = projects.length;

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    // Do not intercept clicks on pill tabs or modal buttons
    if ((e.target as HTMLElement).closest("button, a")) return;
    pointerStart.current = { x: e.clientX, y: e.clientY };
    didDrag.current = false;
    dragXRef.current = 0;
    setDragX(0);
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => {
      if (!pointerStart.current) return;
      const dx = e.clientX - pointerStart.current.x;
      if (Math.abs(dx) > 8) {
        didDrag.current = true;
      }
      // Resistance-damped live horizontal follow
      const clamped = Math.max(-220, Math.min(220, dx));
      dragXRef.current = clamped;
      setDragX(clamped);
    };

    const onUp = () => {
      const finalDx = dragXRef.current;
      setIsDragging(false);
      setDragX(0);
      dragXRef.current = 0;

      if (finalDx < -70) {
        nextProject();
      } else if (finalDx > 70) {
        prevProject();
      }
      pointerStart.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDragging]);

  const openProject = (project: Project) => {
    setExpandedProject(project);
    requestAnimationFrame(() => requestAnimationFrame(() => setModalVisible(true)));
  };

  const closeProject = () => {
    setModalVisible(false);
    window.setTimeout(() => setExpandedProject(null), 260);
  };

  const handleCardClick = (idx: number, isFront: boolean, project: Project) => {
    if (didDrag.current) {
      didDrag.current = false;
      return;
    }
    if (isFront) {
      openProject(project);
    } else {
      setActiveIndex(idx);
    }
  };

  useEffect(() => {
    if (!expandedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expandedProject]);

  const renderCardSchematic = (project: Project) => {
    switch (project.number) {
      case "01":
        return (
          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2.5 font-mono text-[10px]">
            <div className="flex items-center justify-between text-emerald-300">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> Triage Priority: P1
              </span>
              <span className="text-white/50">94% Conf.</span>
            </div>
            <div className="flex items-end gap-1 h-9">
              {[35, 60, 45, 85, 70, 95, 65, 80].map((h, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-t bg-emerald-400/70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        );
      case "02":
        return (
          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between text-orange-300">
              <span className="flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> Parity Audit
              </span>
              <span className="text-emerald-300">PASS</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[92%] bg-orange-400 rounded-full" />
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[88%] bg-emerald-400 rounded-full" />
              </div>
            </div>
          </div>
        );
      case "03":
        return (
          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between text-amber-300">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Source Grounding
              </span>
              <span className="text-white/60">0 Hallucinations</span>
            </div>
            <p className="text-white/60 leading-snug line-clamp-2">
              &quot;SpO2 91% → flagged against admission record #402&quot;
            </p>
          </div>
        );
      default:
        return (
          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between text-sky-300">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Auto Model Card
              </span>
              <span className="text-white/60">v2.4 Verified</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] text-white/70">
              <span className="py-1 rounded bg-white/5 border border-white/10">Data</span>
              <span className="py-1 rounded bg-white/5 border border-white/10">Eval</span>
              <span className="py-1 rounded bg-white/5 border border-white/10">Limits</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="work"
      className="relative bg-[var(--color-obsidian)] text-[var(--color-bg)] py-24 sm:py-32 px-4 sm:px-8 w-full scroll-mt-16 overflow-hidden"
    >
      {/* Subtle ambient glow behind active card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[130px] opacity-20 transition-colors duration-700"
        style={{ backgroundColor: projects[activeIndex]?.accentColor || "#1b6d5a" }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.08em] border-b border-[var(--color-obsidian-hairline)] pb-6 mb-10">
          <div className="flex items-center gap-4">
            <h2 className="font-semibold text-[var(--color-bg)]">
              ● Selected work ({String(total).padStart(2, "0")})
            </h2>
            <span className="text-white/25">/</span>
            <span className="text-white/60">Drag left or right · Click a card to inspect</span>
          </div>

          {/* Swipe / Navigation Controls */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-white/65 mr-2">
              ({String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")})
            </span>
            <button
              onClick={prevProject}
              data-cursor="Prev"
              data-cursor-tone="light"
              className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-[var(--color-accent-bright)] hover:text-[var(--color-obsidian)] hover:border-transparent transition-all duration-200 cursor-pointer text-white/80"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextProject}
              data-cursor="Next"
              data-cursor-tone="light"
              className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-[var(--color-accent-bright)] hover:text-[var(--color-obsidian)] hover:border-transparent transition-all duration-200 cursor-pointer text-white/80"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Select Pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {projects.map((proj, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={proj.number}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? "bg-[var(--color-bg)] text-[var(--color-obsidian)] font-semibold shadow-lg"
                    : "border border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/35"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: proj.accentColor }}
                />
                <span>{proj.number}</span>
                <span>{proj.title}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Swipeable Stacked Deck */}
        <div
          data-cursor={isDragging ? "Dragging" : "Swipe / Open"}
          data-cursor-tone="light"
          className={`relative w-full min-h-[430px] sm:min-h-[470px] flex justify-center items-center perspective-[1400px] touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onPointerDown={handlePointerDown}
        >
          {projects.map((project, idx) => {
            const stackOffset = (idx - activeIndex + total) % total;
            const isFront = stackOffset === 0;

            let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            let opacity = 1;
            let zIndex = 40;

            if (isFront) {
              const rot = dragX * 0.045;
              const lift = isDragging ? 1.02 : 1;
              transform = `translate3d(${dragX}px, 0, 0) scale(${lift}) rotate(${rot}deg)`;
              opacity = 1 - Math.min(0.25, Math.abs(dragX) / 500);
              zIndex = 40;
            } else if (stackOffset === 1) {
              transform = "translate3d(26px, 16px, -50px) scale(0.94) rotate(2.6deg)";
              opacity = 0.8;
              zIndex = 30;
            } else if (stackOffset === 2) {
              transform = "translate3d(-24px, 30px, -100px) scale(0.88) rotate(-2.6deg)";
              opacity = 0.55;
              zIndex = 20;
            } else {
              transform = "translate3d(0px, 44px, -150px) scale(0.82) rotate(0deg)";
              opacity = 0.3;
              zIndex = 10;
            }

            return (
              <div
                key={project.number}
                onClick={() => handleCardClick(idx, isFront, project)}
                className={`absolute top-1/2 left-1/2 w-[clamp(270px,78vw,380px)] min-h-[360px] sm:min-h-[400px] border bg-[var(--color-obsidian-surface)] rounded-[28px] p-6 sm:p-8 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.65)] select-none ${
                  isFront && isDragging
                    ? "transition-none border-white/35"
                    : "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-white/15 hover:border-white/35"
                }`}
                style={{
                  transform: `translate(-50%, -50%) ${transform}`,
                  opacity,
                  zIndex,
                }}
              >
                {/* Live Swipe Direction Stamp */}
                {isFront && Math.abs(dragX) > 45 && (
                  <div
                    className={`absolute top-5 right-5 z-30 px-2.5 py-1 rounded border font-mono text-[10px] font-bold uppercase tracking-widest ${
                      dragX < 0
                        ? "border-emerald-400 text-emerald-300 bg-emerald-950/80"
                        : "border-amber-400 text-amber-300 bg-amber-950/80"
                    }`}
                  >
                    {dragX < 0 ? "Next →" : "← Prev"}
                  </div>
                )}

                <div className="flex flex-col h-full justify-between gap-5">
                  {/* Top Row */}
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <span className="text-white font-semibold">{project.number}</span>
                      <span className="text-white/40">/</span>
                      <span className="text-white/60">{project.year}</span>
                    </div>
                    {project.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/85">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Category */}
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-[1.08] text-[var(--color-bg)]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55">
                      {project.category}
                    </p>
                  </div>

                  {/* Embedded Mini Architecture Preview */}
                  {renderCardSchematic(project)}

                  {/* Footer CTA */}
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider pt-2 border-t border-white/10">
                    <span className="text-white/75">
                      {isFront ? "Open case study" : "Bring forward"}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--color-accent-bright)]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Instruction */}
        <div className="mt-8 flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-white/45">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-bright)] animate-pulse" />
          <span>Drag &amp; fling cards left/right · click behind cards to bring forward · tap front card to open</span>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {expandedProject && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300 ${
            modalVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={closeProject}
            aria-hidden="true"
          />

          <div
            className={`relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-hairline-strong)] rounded-3xl p-6 sm:p-10 shadow-2xl transition-all duration-300 ${
              modalVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
            }`}
          >
            <button
              onClick={closeProject}
              className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2.5 rounded-full border border-[var(--color-hairline)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-hairline-strong)] transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 eyebrow pb-5 hairline-b text-[var(--color-subtle)] pr-12">
              <div className="flex items-center gap-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: expandedProject.accentColor }}
                />
                <span className="font-semibold text-[var(--color-text)]">
                  {expandedProject.number} {"//"} {expandedProject.category}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span>{expandedProject.year}</span>
                {expandedProject.badge && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium"
                    style={{
                      backgroundColor: `${expandedProject.accentColor}1a`,
                      color: expandedProject.accentColor,
                      border: `1px solid ${expandedProject.accentColor}44`,
                    }}
                  >
                    {expandedProject.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-6 sm:pt-8">
              <h3 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
                {expandedProject.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg text-[var(--color-muted)] max-w-2xl leading-relaxed">
                {expandedProject.description}
              </p>
            </div>

            <div
              className="mt-8 rounded-2xl border p-6 sm:p-8 flex flex-col gap-2"
              style={{
                backgroundColor: `${expandedProject.accentColor}0f`,
                borderColor: `${expandedProject.accentColor}33`,
              }}
            >
              <span className="eyebrow font-semibold" style={{ color: expandedProject.accentColor }}>
                Measured Impact
              </span>
              <span className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
                {expandedProject.highlight}
              </span>
            </div>

            <div className="pt-6 mt-8 hairline-t flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {expandedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-3 py-1 rounded-full bg-[var(--color-bg)] border border-[var(--color-hairline)] text-[var(--color-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {expandedProject.githubUrl && (
                  <a
                    href={expandedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border border-[var(--color-hairline)] text-[var(--color-label)] hover:text-[var(--color-text)] hover:border-[var(--color-hairline-strong)] hover:bg-[var(--color-bg)] transition-all"
                    aria-label="GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {expandedProject.liveUrl && (
                  <a
                    href={expandedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300"
                  >
                    <span>Open project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
