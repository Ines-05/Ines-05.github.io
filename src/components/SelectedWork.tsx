"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { projects, type Project } from "@/data/projects";

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const didDrag = useRef(false);

  const total = projects.length;

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  // Pointer Events cover mouse, touch, and pen in one code path — plain
  // touch events alone would miss mouse/trackpad dragging in a desktop browser.
  // Tracked via window listeners (rather than setPointerCapture) because
  // capturing the pointer on the container retargets the later "click" event
  // to the container itself, which would stop each card's own onClick firing.
  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStart.current = { x: e.clientX, y: e.clientY };
    didDrag.current = false;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => {
      if (!pointerStart.current) return;
      if (Math.abs(e.clientX - pointerStart.current.x) > 10) {
        didDrag.current = true;
      }
    };

    const onUp = (e: PointerEvent) => {
      setIsDragging(false);
      if (!pointerStart.current) return;
      const diff = pointerStart.current.x - e.clientX;

      if (diff > 50) {
        nextProject();
      } else if (diff < -50) {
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

  const handleCardClick = (idx: number, isFront: boolean, project: Project) => {
    // A drag that ended over a card shouldn't also register as a click.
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

  const openProject = (project: Project) => {
    setExpandedProject(project);
    requestAnimationFrame(() => requestAnimationFrame(() => setModalVisible(true)));
  };

  const closeProject = () => {
    setModalVisible(false);
    window.setTimeout(() => setExpandedProject(null), 250);
  };

  useEffect(() => {
    if (!expandedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expandedProject]);

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto w-full scroll-mt-16">
      {/* Eyebrow Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-6 mb-12">
        <div className="flex items-center gap-4">
          <h2 className="text-xs font-semibold tracking-wider uppercase text-[var(--color-text)]">
            Selected work ({String(total).padStart(2, "0")})
          </h2>
          <span className="text-[var(--color-hairline-strong)]">/</span>
          <span className="text-[var(--color-label)]">Swipe to cycle, tap a card for details</span>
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

      {/* Swipeable Stacked Square Card Deck */}
      <div
        className={`relative w-full min-h-[380px] sm:min-h-[440px] flex justify-center items-center pt-4 perspective-[1200px] touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onPointerDown={handlePointerDown}
      >
        {projects.map((project, idx) => {
          const stackOffset = (idx - activeIndex + total) % total;

          let transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
          let opacity = 1;
          let zIndex = 40;

          if (stackOffset === 0) {
            transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            opacity = 1;
            zIndex = 40;
          } else if (stackOffset === 1) {
            transform = "translate3d(0, 16px, -40px) scale(0.94) rotate(1.4deg)";
            opacity = 0.75;
            zIndex = 30;
          } else if (stackOffset === 2) {
            transform = "translate3d(0, 30px, -80px) scale(0.88) rotate(-1.4deg)";
            opacity = 0.5;
            zIndex = 20;
          } else {
            transform = "translate3d(0, 44px, -120px) scale(0.82) rotate(0deg)";
            opacity = 0.25;
            zIndex = 10;
          }

          const isFront = stackOffset === 0;

          return (
            <div
              key={project.number}
              onClick={() => handleCardClick(idx, isFront, project)}
              className="absolute top-1/2 left-1/2 aspect-square w-[clamp(220px,62vw,300px)] border border-[var(--color-hairline)] bg-[var(--color-surface)] rounded-[28px] p-6 sm:p-7 shadow-[0_24px_50px_-18px_rgba(24,26,22,0.2)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none hover:border-[var(--color-hairline-strong)]"
              style={{
                transform: `translate(-50%, -50%) ${transform}`,
                opacity,
                zIndex,
              }}
            >
              <div className="flex flex-col h-full justify-between">
                <div className="flex items-center justify-between eyebrow">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: project.accentColor }}
                    />
                    <span className="text-[var(--color-text)] font-semibold">{project.number}</span>
                  </div>
                  <span className="text-[var(--color-subtle)]">{project.year}</span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold leading-[1.05] text-[var(--color-text)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 eyebrow text-[var(--color-label)]">{project.category}</p>
                </div>

                <div
                  className="flex items-center justify-between eyebrow font-semibold"
                  style={{ color: isFront ? project.accentColor : "var(--color-subtle)" }}
                >
                  <span>{isFront ? "View project" : "Bring forward"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Swipe cue indicator underneath cards */}
      <div className="mt-8 flex items-center justify-center gap-2 eyebrow text-[var(--color-subtle)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
        <span>Swipe or click a card to cycle the stack · tap the front card to open it</span>
      </div>

      {/* Detail Modal — large card with full project information */}
      {expandedProject && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300 ${
            modalVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-[var(--color-text)]/45 backdrop-blur-sm"
            onClick={closeProject}
            aria-hidden="true"
          />

          <div
            className={`relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[var(--color-surface)] border border-[var(--color-hairline)] rounded-2xl p-6 sm:p-10 shadow-[0_40px_80px_-20px_rgba(24,26,22,0.35)] transition-all duration-300 ${
              modalVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-3"
            }`}
          >
            <button
              onClick={closeProject}
              className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2 rounded-full border border-[var(--color-hairline)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-hairline-strong)] transition-colors"
              aria-label="Close project details"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between eyebrow pb-5 hairline-b text-[var(--color-subtle)] pr-10">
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
                    className="px-2 py-0.5 rounded text-[10px] font-mono font-medium"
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
              <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)] max-w-xl leading-relaxed">
                {expandedProject.description}
              </p>
            </div>

            <div
              className="mt-8 rounded-xl border p-6 sm:p-8 flex flex-col gap-2"
              style={{
                backgroundColor: `${expandedProject.accentColor}0f`,
                borderColor: `${expandedProject.accentColor}33`,
              }}
            >
              <span className="eyebrow font-semibold" style={{ color: expandedProject.accentColor }}>
                Impact
              </span>
              <span className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
                {expandedProject.highlight}
              </span>
            </div>

            <div className="pt-6 mt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {expandedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-hairline)] text-[var(--color-muted)]"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300"
                  >
                    <span>Explore</span>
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
