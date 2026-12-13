"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--color-bg)]/88 hairline-b transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand / Monogram */}
        <Link
          href="/"
          data-cursor="Home"
          className="group flex items-center gap-3 text-sm text-[var(--color-text)]"
        >
          <span className="w-8 h-8 rounded-lg border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] flex items-center justify-center font-serif italic text-sm font-semibold text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-on-accent)] group-hover:border-[var(--color-accent)] transition-all duration-300">
            {profile.name.charAt(0)}
            {profile.surname.charAt(0)}
          </span>
          <span className="font-serif text-base font-semibold tracking-tight">
            {profile.name}{" "}
            <span className="italic font-normal text-[var(--color-muted)]">
              {profile.surname}
            </span>
          </span>
        </Link>

        {/* Clean Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 eyebrow">
          <Link href="/#focus" className="hover:text-[var(--color-text)] transition-colors">
            Practice
          </Link>
          <Link href="/#work" className="hover:text-[var(--color-text)] transition-colors">
            Work
          </Link>
          <Link href="/articles" className="hover:text-[var(--color-text)] transition-colors">
            Writing
          </Link>
          <a
            href={profile.socials.email}
            data-cursor="Email"
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--color-hairline-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)] hover:border-[var(--color-accent)] transition-all duration-300 text-[11px]"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg border border-[var(--color-hairline)] text-[var(--color-muted)] hover:text-[var(--color-text)]"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Live scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-[var(--color-accent)] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden hairline-b bg-[var(--color-bg)] px-6 py-6 flex flex-col gap-5 eyebrow">
          <Link
            href="/#focus"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>01 // Practice &amp; Focus</span>
            <span>→</span>
          </Link>
          <Link
            href="/#work"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>02 // Selected Work</span>
            <span>→</span>
          </Link>
          <Link
            href="/articles"
            onClick={() => setIsOpen(false)}
            className="text-base text-[var(--color-text)] hover:text-[var(--color-accent)] flex items-center justify-between"
          >
            <span>03 // Writing &amp; Notes</span>
            <span>→</span>
          </Link>
          <a
            href={profile.socials.email}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] font-semibold text-xs tracking-wider uppercase"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
