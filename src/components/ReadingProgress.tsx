"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-label)]">
      <span>Read</span>
      <span className="text-[var(--color-accent)] font-semibold">{Math.round(progress)}%</span>
    </div>
  );
}
