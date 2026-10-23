"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--color-bg)]/90 hairline-b transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-bold tracking-tight text-sm uppercase text-[var(--color-text)]"
        >
          <span className="w-7 h-7 rounded border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] flex items-center justify-center text-[10px] font-mono text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-on-accent)] transition-all duration-300">
            {profile.name.charAt(0)}{profile.surname.charAt(0)}
          </span>
          <span className="tracking-wide">
            {profile.name} <span className="text-[var(--color-muted)] font-normal">{profile.surname}</span>
          </span>
        </Link>

        {/* Center: Live Status Indicator */}
        <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)] eyebrow">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-400">{profile.location}</span>
          <span className="text-zinc-700">/</span>
          <span className="text-[var(--color-accent)]">{profile.status}</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 eyebrow">
          <Link href="/#work" className="hover:text-white transition-colors">
            Work
          </Link>
          <Link href="/articles" className="hover:text-white transition-colors">
            Articles
          </Link>
          <Link href="/#capabilities" className="hover:text-white transition-colors">
            Capabilities
          </Link>
          <a
            href={profile.socials.email}
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] transition-all duration-300 text-[11px]"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded border border-[var(--color-hairline)] text-zinc-300 hover:text-white"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden hairline-b bg-[var(--color-bg)] px-6 py-8 flex flex-col gap-6 eyebrow">
          <div className="flex items-center gap-2 pb-4 hairline-b text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>{profile.status}</span>
          </div>

          <Link
            href="/#work"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>01 // Selected Work</span>
            <span>→</span>
          </Link>
          <Link
            href="/articles"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>02 // Articles &amp; Writing</span>
            <span>→</span>
          </Link>
          <Link
            href="/#capabilities"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>03 // Capabilities &amp; Services</span>
            <span>→</span>
          </Link>
          <a
            href={profile.socials.email}
            className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] font-semibold text-xs tracking-wider uppercase"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
