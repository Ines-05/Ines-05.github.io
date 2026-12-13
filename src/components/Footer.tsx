"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const rawEmail = profile.socials.email.replace("mailto:", "");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(rawEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = profile.socials.email;
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[var(--color-obsidian)] text-[var(--color-bg)] border-t border-[var(--color-obsidian-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-32">
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-accent-bright)] mb-6">
          <span>● Got something meaningful in mind?</span>
        </div>

        {/* Giant Kinetic Link */}
        <a
          href={profile.socials.email}
          data-cursor="Say hi"
          data-cursor-tone="light"
          className="group block font-serif text-[clamp(44px,9.5vw,124px)] font-semibold tracking-[-0.025em] leading-[0.95] text-[var(--color-bg)] hover:text-[var(--color-accent-bright)] transition-colors duration-300 py-4"
        >
          <span className="flex items-center gap-4 sm:gap-8 flex-wrap">
            <span>Let&apos;s talk</span>
            <span className="inline-block transform group-hover:translate-x-4 group-hover:-translate-y-3 transition-transform duration-300 text-[var(--color-accent-bright)]">
              →
            </span>
          </span>
        </a>

        {/* Quick Email Copy + Status */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            data-cursor="Copy"
            data-cursor-tone="light"
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-white/85 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--color-accent-bright)]" />
                <span className="text-[var(--color-accent-bright)]">Copied {rawEmail}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-white/60" />
                <span>{rawEmail}</span>
              </>
            )}
          </button>

          <span className="font-mono text-[11px] uppercase tracking-wider text-white/45">
            {profile.status}
          </span>
        </div>

        {/* Bottom Metadata & Actions */}
        <div className="border-t border-[var(--color-obsidian-hairline)] pt-10 mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
          <span>{profile.location}</span>

          <div className="flex items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-accent-bright)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-accent-bright)] transition-colors"
            >
              LinkedIn
            </a>
            {profile.socials.twitter && (
              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent-bright)] transition-colors"
              >
                Twitter / X
              </a>
            )}
          </div>

          <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
            <span>
              © {currentYear} {profile.name} {profile.surname}
            </span>
            <button
              onClick={scrollToTop}
              className="hover:text-[var(--color-accent-bright)] transition-colors cursor-pointer text-right"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
