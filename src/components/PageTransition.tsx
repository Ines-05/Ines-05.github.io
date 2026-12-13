"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export function PageTransition() {
  const [phase, setPhase] = useState<"covering" | "revealing" | "done">("covering");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const immediate = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(immediate);
    }

    const startReveal = window.setTimeout(() => {
      setPhase("revealing");
    }, 180);

    const finish = window.setTimeout(() => {
      setPhase("done");
    }, 1050);

    return () => {
      window.clearTimeout(startReveal);
      window.clearTimeout(finish);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none flex"
    >
      {[0, 1, 2, 3, 4].map((barIndex) => (
        <div
          key={barIndex}
          className="flex-1 h-full bg-[var(--color-obsidian)] -mr-px flex items-center justify-center"
          style={{
            transform: phase === "revealing" ? "translateY(-102%)" : "translateY(0%)",
            transition: "transform 0.72s cubic-bezier(0.76, 0, 0.24, 1)",
            transitionDelay: `${barIndex * 55}ms`,
          }}
        >
          {barIndex === 2 && (
            <span
              className="font-serif italic text-2xl sm:text-3xl text-[var(--color-bg)] transition-opacity duration-200"
              style={{ opacity: phase === "covering" ? 1 : 0 }}
            >
              {profile.name.charAt(0)}
              {profile.surname.charAt(0)}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
