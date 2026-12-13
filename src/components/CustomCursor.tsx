"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [tone, setTone] = useState<"default" | "light">("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target) {
        setLabel(target.getAttribute("data-cursor"));
        setTone(target.getAttribute("data-cursor-tone") === "light" ? "light" : "default");
      } else {
        setLabel(null);
        setTone("default");
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9990] pointer-events-none hidden md:block -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          label
            ? tone === "light"
              ? "px-3.5 py-1.5 bg-[var(--color-bg)] text-[var(--color-obsidian)] shadow-xl scale-100"
              : "px-3.5 py-1.5 bg-[var(--color-accent)] text-[var(--color-on-accent)] shadow-lg scale-100"
            : "w-3 h-3 bg-[var(--color-accent)]/70 scale-100"
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
