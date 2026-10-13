"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-zinc-950/85 border-b border-zinc-800/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Brand / Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight text-zinc-100 hover:text-white transition-colors"
        >
          <span className="w-6 h-6 border border-zinc-700 rounded flex items-center justify-center text-xs font-mono text-amber-400/90 group-hover:border-amber-400 transition-colors">
            ◈
          </span>
          <span className="font-semibold uppercase tracking-wider text-xs">
            {profile.name} {profile.surname}
          </span>
        </Link>

        {/* Center: Live Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 text-xs font-mono text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-zinc-400">{profile.location}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-emerald-400/90">{profile.status}</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono uppercase tracking-wider text-zinc-400">
          <Link href="/#work" className="hover:text-zinc-100 transition-colors flex items-center gap-1.5">
            <span className="text-zinc-600 font-sans">01</span>
            <span>Work</span>
          </Link>
          <Link href="/articles" className="hover:text-zinc-100 transition-colors flex items-center gap-1.5">
            <span className="text-zinc-600 font-sans">02</span>
            <span>Articles</span>
          </Link>
          <Link href="/#capabilities" className="hover:text-zinc-100 transition-colors flex items-center gap-1.5">
            <span className="text-zinc-600 font-sans">03</span>
            <span>Stack</span>
          </Link>
          <Link href="/#contact" className="hover:text-zinc-100 transition-colors flex items-center gap-1.5">
            <span className="text-zinc-600 font-sans">04</span>
            <span>Contact</span>
          </Link>

          <div className="h-4 w-px bg-zinc-800" />

          {/* Social / External */}
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1 rounded border border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <ArrowUpRight className="w-3 h-3 text-zinc-500" />
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-zinc-950 px-6 py-6 flex flex-col gap-4 font-mono text-xs uppercase tracking-wider">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-800/80 text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>{profile.status}</span>
          </div>

          <Link
            href="/#work"
            onClick={() => setIsOpen(false)}
            className="py-2 text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>01 // Selected Work</span>
            <span className="text-zinc-600">→</span>
          </Link>
          <Link
            href="/articles"
            onClick={() => setIsOpen(false)}
            className="py-2 text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>02 // Articles &amp; Writing</span>
            <span className="text-zinc-600">→</span>
          </Link>
          <Link
            href="/#capabilities"
            onClick={() => setIsOpen(false)}
            className="py-2 text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>03 // Tech Stack</span>
            <span className="text-zinc-600">→</span>
          </Link>
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="py-2 text-zinc-300 hover:text-white flex items-center justify-between"
          >
            <span>04 // Contact</span>
            <span className="text-zinc-600">→</span>
          </Link>
        </div>
      )}
    </header>
  );
}
