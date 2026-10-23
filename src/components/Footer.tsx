"use client";

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="hairline-t bg-[var(--color-bg)] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-32">
        <div className="eyebrow mb-6">
          <span>Got something in mind?</span>
        </div>

        {/* Giant Kinetic Link */}
        <a
          href={profile.socials.email}
          className="group block text-[clamp(44px,9.5vw,130px)] font-extrabold tracking-[-0.04em] uppercase leading-[0.9] text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors duration-300 py-4"
        >
          <span className="flex items-center gap-4 sm:gap-8 flex-wrap">
            <span>Let&apos;s talk</span>
            <span className="inline-block transform group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform duration-300 text-[var(--color-accent)]">
              →
            </span>
          </span>
        </a>

        {/* Bottom Metadata & Actions */}
        <div className="hairline-t pt-10 mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 eyebrow">
          <a
            href={profile.socials.email}
            className="text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors lowercase"
          >
            {profile.socials.email.replace("mailto:", "")}
          </a>

          <div className="flex items-center gap-6">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-muted)] hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-muted)] hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            {profile.socials.twitter && (
              <a
                href={profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-muted)] hover:text-white transition-colors"
              >
                Twitter / X
              </a>
            )}
          </div>

          <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
            <span>© {currentYear} {profile.name} {profile.surname}</span>
            <button
              onClick={scrollToTop}
              className="hover:text-[var(--color-accent)] transition-colors cursor-pointer text-right"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
