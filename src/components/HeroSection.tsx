"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
  const revealDelay = (firstName.length + lastName.length) * 50 + 500;

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-between pt-12 pb-10 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-hidden">
      <span className="eyebrow text-[var(--color-accent)] font-semibold">
        ● {profile.role} — Healthcare &amp; Responsible AI
      </span>

      {/* Main content: name + summary on the left, portrait on the right */}
      <div className="py-10 sm:py-16 my-auto relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-8">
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

          <p className="mt-8 text-lg sm:text-xl text-[var(--color-muted)] max-w-xl font-light tracking-tight leading-snug">
            {profile.bio}
          </p>
        </div>

        {/* Portrait: parallaxes opposite to the name on scroll, reveals right after it */}
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div
            className="will-change-transform transition-transform duration-75 ease-out"
            style={{ transform: `translate3d(0, ${scrollOffset * -0.22}px, 0)` }}
          >
            <div className="relative aspect-[4/5] w-[clamp(180px,42vw,260px)] rounded-[28px] overflow-hidden border border-[var(--color-hairline-strong)] shadow-[0_24px_50px_-18px_rgba(24,26,22,0.2)]">
              <div
                className="absolute inset-0 photo-reveal"
                style={{ animationDelay: `${revealDelay}ms` }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    fill
                    sizes="(min-width: 1024px) 260px, 42vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(150deg, var(--color-accent-soft), transparent 70%)",
                    }}
                  >
                    <span className="font-serif text-6xl sm:text-7xl font-semibold text-[var(--color-accent)]">
                      {profile.name.charAt(0)}
                      {profile.surname.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Row */}
      <div className="hairline-t pt-6 flex items-center justify-between gap-6 eyebrow text-[var(--color-label)]">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
          {profile.location}
        </span>
      </div>
    </section>
  );
}
