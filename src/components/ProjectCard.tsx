import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-900/60 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-700">
      {/* Top Meta Row */}
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-zinc-800/60 font-mono text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="text-amber-400/90 font-semibold">{project.number}</span>
            <span>/</span>
            <span className="uppercase tracking-wider">{project.category}</span>
          </div>
          <span className="text-zinc-400">{project.year}</span>
        </div>

        {/* Project Title & Description */}
        <div className="pt-6 space-y-3">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 group-hover:text-white transition-colors flex items-center justify-between">
            <span>{project.title}</span>
          </h3>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Tags & External Links */}
      <div className="pt-8 mt-6 border-t border-zinc-800/60 flex flex-wrap items-center justify-between gap-4">
        {/* Tech Badges */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border border-zinc-800 bg-zinc-950/80 text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-zinc-700 bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-mono uppercase font-semibold transition-colors"
            >
              <span>Explore</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
