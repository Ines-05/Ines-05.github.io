import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-zinc-800 bg-zinc-950 mt-32">
      {/* Large Statement Call to Action Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-20 sm:py-28 border-b border-zinc-800">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 text-xs font-mono uppercase text-amber-400/90 bg-zinc-900/60">
            <span>● 04 // Contact &amp; Inquiry</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-none">
            Have an idea in mind? Let&apos;s build it.
          </h2>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl">
            Currently open to select freelance projects, open source collaborations, and engineering roles.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href={profile.socials.email}
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white bg-white text-zinc-950 hover:bg-zinc-200 text-sm font-mono font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Initiate Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-300 hover:text-white text-sm font-mono uppercase tracking-wider transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-zinc-300 hover:text-white text-sm font-mono uppercase tracking-wider transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Ledger / Colophon */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-zinc-500 uppercase tracking-wider">
        <div>
          <span>© {currentYear} {profile.name} {profile.surname}. ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex items-center gap-6">
          <span>STATIC ARCHITECTURE / NEXT.JS</span>
          <span className="hidden md:inline">◆</span>
          <span className="hidden md:inline">GITHUB PAGES</span>
        </div>
      </div>
    </footer>
  );
}
