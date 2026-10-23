"use client";

import { useEffect, useState } from "react";

export function PageTransition() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    // Reveal animation on first load
    const timer = setTimeout(() => {
      setActive(false);
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none flex"
    >
      {[0, 1, 2, 3, 4].map((barIndex) => (
        <div
          key={barIndex}
          className="flex-1 h-full bg-[var(--color-text)] -mr-px"
          style={{
            transform: active ? "translateY(0%)" : "translateY(-101%)",
            transition: "transform 0.65s cubic-bezier(0.76, 0, 0.24, 1)",
            transitionDelay: `${barIndex * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}
