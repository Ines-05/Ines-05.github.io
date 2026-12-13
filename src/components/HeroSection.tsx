"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSection() {
  const [scrollOffset, setScrollOffset] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        setScrollOffset(window.scrollY * 0.45);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 12, y: -ny * 12 });
  };

  const handleFrameLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const firstName = profile.name.split("");
  const lastName = profile.surname.split("");
  const revealDelay = (firstName.length + lastName.length) * 45 + 350;

  return (
    <section className="relative min-h-[88vh] paper-grain flex flex-col justify-between pt-10 sm:pt-14 pb-10 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-hidden">
      {/* Main Grid: Crossover Kinetic Name + Bio on Left, 3D Specimen Portrait on Right */}
      <div className="py-8 sm:py-14 my-auto relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] eyebrow text-[var(--color-accent)] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
            <span>{profile.role}</span>
          </div>

          <h1 className="font-serif text-[clamp(48px,9.2vw,126px)] font-semibold tracking-[-0.025em] leading-[0.9] select-none text-[var(--color-text)]">
            {/* First Name: translates RIGHT on scroll */}
            <div
              className="will-change-transform transition-transform duration-75 ease-out"
              style={{
                transform: `translate3d(${scrollOffset}px, 0, 0)`,
              }}
            >
              <span className="inline-block overflow-hidden pb-1">
                {firstName.map((char, i) => (
                  <span
                    key={`fn-${i}`}
                    className="kinetic-char hover:text-[var(--color-accent)] transition-colors duration-200"
                    style={{ animationDelay: `${i * 45}ms` }}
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
              <span className="inline-block overflow-hidden pb-2 text-[var(--color-subtle)] hover:text-[var(--color-text)] transition-colors">
                {lastName.map((char, i) => (
                  <span
                    key={`ln-${i}`}
                    className="kinetic-char"
                    style={{ animationDelay: `${(firstName.length + i) * 45 + 50}ms` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </div>
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-[var(--color-muted)] max-w-xl font-normal leading-relaxed">
            {profile.bio}
          </p>

          {/* Action Jump */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              data-cursor="Explore"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] text-xs font-mono uppercase tracking-wider transition-all duration-300"
            >
              <span>Inspect projects</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#focus"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text)] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Three lenses</span>
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D Specimen Portrait Frame + Rotating Stamp */}
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div
            className="will-change-transform transition-transform duration-75 ease-out relative"
            style={{ transform: `translate3d(0, ${scrollOffset * -0.2}px, 0)` }}
          >
            {/* Rotating Editorial Seal */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute -top-9 -left-9 z-20 w-24 h-24 items-center justify-center pointer-events-none"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow text-[var(--color-accent)]">
                <defs>
                  <path
                    id="sealPath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-current font-mono text-[8.3px] uppercase tracking-[0.21em]">
                  <textPath href="#sealPath">
                    HEALTHCARE AI • RESPONSIBLE ML • TRUST •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-2 h-2 rounded-full bg-[var(--color-signal)]" />
            </div>

            {/* 3D Tilt Frame */}
            <div
              ref={frameRef}
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              data-cursor="Hello"
              className="relative aspect-[4/5] w-[clamp(210px,46vw,290px)] rounded-[28px] overflow-hidden border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] shadow-[0_28px_60px_-20px_rgba(23,25,22,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
            >
              {/* Corner Registration Marks */}
              <span className="absolute top-3 left-3 z-20 font-mono text-[10px] text-[var(--color-subtle)] select-none">+</span>
              <span className="absolute top-3 right-3 z-20 font-mono text-[10px] text-[var(--color-subtle)] select-none">+</span>
              <span className="absolute bottom-3 left-3 z-20 font-mono text-[10px] text-[var(--color-subtle)] select-none">+</span>
              <span className="absolute bottom-3 right-3 z-20 font-mono text-[10px] text-[var(--color-subtle)] select-none">+</span>

              <div
                className="absolute inset-0 photo-reveal"
                style={{ animationDelay: `${revealDelay}ms` }}
              >
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    fill
                    sizes="(min-width: 1024px) 290px, 46vw"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col items-center justify-between p-7"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, var(--color-accent-soft), transparent 65%), linear-gradient(160deg, var(--color-surface) 0%, #ebe4d2 100%)",
                    }}
                  >
                    <span className="eyebrow text-[var(--color-label)] self-start pt-2">
                      SPECIMEN // 01
                    </span>
                    <span className="font-serif italic text-7xl sm:text-8xl font-semibold text-[var(--color-accent)] tracking-tight">
                      {profile.name.charAt(0)}
                      {profile.surname.charAt(0)}
                    </span>
                    <div className="w-full hairline-t pt-3 flex items-center justify-between eyebrow text-[10px] text-[var(--color-label)]">
                      <span>{profile.name} {profile.surname}</span>
                      <span className="text-[var(--color-signal)]">● ACTIVE</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
