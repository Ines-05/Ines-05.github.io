"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSection() {
  const firstName = profile.name.split("");
  const lastName = profile.surname.split("");

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-10 pb-12 px-4 sm:px-8 max-w-7xl mx-auto w-full">
      {/* Top Eyebrow Meta */}
      <div className="flex flex-wrap items-center justify-between gap-4 eyebrow hairline-b pb-4">
        <span>(Portfolio / ©2026)</span>
        <span className="hidden md:inline text-zinc-600">/</span>
        <span className="text-zinc-300">{profile.role}</span>
        <span className="hidden md:inline text-zinc-600">/</span>
        <span className="text-sky-300 font-mono">{profile.location}</span>
      </div>

      {/* Main Kinetic Display Heading */}
      <div className="py-12 sm:py-20 my-auto">
        <h1 className="text-[clamp(54px,11vw,140px)] font-extrabold tracking-[-0.04em] uppercase leading-[0.9] select-none text-[var(--color-text)]">
          {/* First Name Letters */}
          <div className="overflow-hidden">
            <span className="inline-block">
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

          {/* Surname Letters */}
          <div className="overflow-hidden">
            <span className="inline-block text-[var(--color-label)] hover:text-[var(--color-text)] transition-colors">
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

        <p className="mt-8 text-xl sm:text-3xl text-[var(--color-muted)] max-w-3xl font-light tracking-tight leading-snug">
          {profile.tagline}
        </p>
      </div>

      {/* Hero Bottom Row */}
      <div className="hairline-t pt-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
        <p className="text-[var(--color-muted)] text-sm sm:text-base max-w-lg leading-relaxed">
          {profile.bio}
        </p>

        <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
          <span className="eyebrow flex items-center gap-1.5 animate-pulse text-zinc-400">
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Scroll, gently</span>
          </span>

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
