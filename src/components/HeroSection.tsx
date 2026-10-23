"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        // Subtle, smooth horizontal parallax crossover factor
        const scroll = window.scrollY;
        setScrollOffset(scroll * 0.45);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const firstName = profile.name.split("");
  const lastName = profile.surname.split("");

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-between pt-12 pb-12 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-hidden">
      <span className="eyebrow text-[var(--color-accent)] font-semibold">
        ● {profile.role} — Healthcare &amp; Responsible AI
      </span>

      {/* Main Display Heading with Horizontal Crossover Parallax */}
      <div className="py-10 sm:py-20 my-auto relative">
        <h1 className="font-serif text-[clamp(42px,8.5vw,116px)] font-semibold tracking-[-0.02em] leading-[0.95] select-none text-[var(--color-text)]">
          {/* First Name: translates RIGHT on scroll */}
          <div
            className="will-change-transform transition-transform duration-75 ease-out"
            style={{
              transform: `translate3d(${scrollOffset}px, 0, 0)`,
            }}
          >
            <span className="inline-block">
              {firstName.map((char, i) => (
                <span
                  key={`fn-${i}`}
                  className="kinetic-char hover:text-[var(--color-accent)] transition-colors duration-200"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </div>

          {/* Last Name: translates LEFT in opposite direction on scroll, crossing over */}
          <div
            className="will-change-transform transition-transform duration-75 ease-out mt-1 italic"
            style={{
              transform: `translate3d(-${scrollOffset}px, 0, 0)`,
            }}
          >
            <span className="inline-block text-[var(--color-subtle)] hover:text-[var(--color-text)] transition-colors">
              {lastName.map((char, i) => (
                <span
                  key={`ln-${i}`}
                  className="kinetic-char"
                  style={{ animationDelay: `${(firstName.length + i) * 50 + 60}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </div>
        </h1>

        <p className="mt-8 text-lg sm:text-2xl text-[var(--color-muted)] max-w-2xl font-light tracking-tight leading-snug">
          {profile.tagline}
        </p>
      </div>

      {/* Hero Bottom Row */}
      <div className="hairline-t pt-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <p className="text-[var(--color-muted)] text-sm sm:text-base max-w-lg leading-relaxed">
          {profile.bio}
        </p>

        <div>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] text-xs font-mono uppercase tracking-wider transition-all duration-300"
          >
            <span>See the work</span>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
