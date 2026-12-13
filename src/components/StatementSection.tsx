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
  const litCount = Math.min(totalWords, Math.max(1, Math.ceil(scrollProgress * totalWords)));

  return (
    <div ref={containerRef} className="relative h-[160vh] bg-[var(--color-bg)] paper-grain">
      {/* Pinned Sticky 100vh Viewport */}
      <div className="sticky top-0 h-screen flex flex-col justify-center px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between eyebrow mb-8 hairline-b pb-4">
          <span className="text-[var(--color-accent)] font-semibold">
            ● Manifesto // Conviction
          </span>
          <span className="font-mono text-[var(--color-label)]">
            ({String(litCount).padStart(2, "0")} / {String(totalWords).padStart(2, "0")})
          </span>
        </div>

        <p className="font-serif text-[clamp(30px,5vw,76px)] font-semibold tracking-[-0.02em] leading-[1.08] flex flex-wrap gap-x-[0.27em] gap-y-[0.08em] max-w-6xl select-none">
          {words.map((word, i) => {
            const threshold = i / totalWords;
            const isLit = scrollProgress >= threshold;
            const isAccent = word.toLowerCase() === profile.statementAccentWord.toLowerCase();
            const isItalic = profile.statementItalicWords.some(
              (w) => w.toLowerCase() === word.toLowerCase()
            );

            return (
              <span
                key={`${word}-${i}`}
                className="transition-all duration-300"
                style={{
                  color: isLit
                    ? isAccent
                      ? "var(--color-accent)"
                      : "var(--color-text)"
                    : "rgba(23, 25, 22, 0.14)",
                  fontStyle: isItalic ? "italic" : "normal",
                  transform: isLit ? "translateY(0)" : "translateY(2px)",
                }}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Scroll Progress Hairline */}
        <div className="mt-12 flex items-center gap-4">
          <div className="w-56 h-[2px] bg-[var(--color-hairline)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--color-accent)] transition-all duration-75"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <span className="eyebrow text-[10px] text-[var(--color-subtle)]">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
