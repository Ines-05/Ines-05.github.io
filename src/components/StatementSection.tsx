"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

export function StatementSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollDistance = rect.height - windowHeight;

      if (totalScrollDistance <= 0) return;

      // Distance from top of container to top of viewport
      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollDistance));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const words = profile.statementText;
  const totalWords = words.length;

  return (
    <div ref={containerRef} className="relative h-[150vh] bg-[var(--color-bg)]">
      {/* Pinned Sticky 100vh Viewport */}
      <div className="sticky top-0 h-screen flex flex-col justify-center px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <span className="eyebrow text-[var(--color-accent)] mb-8">
          (Statement // Philosophy)
        </span>

        <p className="font-serif text-[clamp(32px,5.2vw,78px)] font-semibold tracking-[-0.015em] leading-[1.1] flex flex-wrap gap-x-[0.28em] gap-y-[0.1em] max-w-6xl select-none">
          {words.map((word, i) => {
            // Calculate threshold for each word to illuminate
            const threshold = i / totalWords;
            const isLit = scrollProgress >= threshold;
            const isAccent = word.toLowerCase() === profile.statementAccentWord.toLowerCase();
            const isItalic = profile.statementItalicWords.some(
              (w) => w.toLowerCase() === word.toLowerCase()
            );

            return (
              <span
                key={`${word}-${i}`}
                className="transition-colors duration-200"
                style={{
                  color: isLit
                    ? isAccent
                      ? "var(--color-accent)"
                      : "var(--color-text)"
                    : "rgba(24, 26, 22, 0.18)",
                  fontStyle: isItalic ? "italic" : "normal",
                }}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Progress Bar under the statement */}
        <div className="mt-12 w-48 h-[2px] bg-[var(--color-hairline)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-all duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
