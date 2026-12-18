"use client";

import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import type { Project } from "@/lib/projects";

const FILTERS = ["All", "Python", "RAG", "Docker", "Full-Stack"];

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) =>
      p.tech_stack.some((t) =>
        t.toLowerCase().includes(filter.toLowerCase())
      )
    );
  }, [filter, projects]);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-sm px-4 py-1.5 rounded-md border transition-colors ${
              filter === f
                ? "bg-[#FAFAFA] text-[#09090B] border-[#FAFAFA]"
                : "bg-white/[0.02] text-[#A1A1AA] border-white/10 hover:text-[#FAFAFA]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-[#A1A1AA]">No projects match this filter.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="border border-white/10 rounded-2xl p-8 bg-white/[0.02] hover:border-white/20 transition-colors flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">
                  {project.category}
                </span>
                <div className="flex gap-2">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors p-2 border border-white/10 rounded-md bg-white/[0.02]"
                      aria-label="GitHub repository"
                    >
                      <GithubIcon size={16} />
                    </a>
                  )}
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors p-2 border border-white/10 rounded-md bg-white/[0.02]"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-semibold text-[#FAFAFA] mb-3">
                {project.title}
              </h3>

              <p className="text-[#A1A1AA] leading-relaxed mb-6">
                {project.description || "A project in active development."}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-medium text-[#FAFAFA] uppercase tracking-wider mb-3">
                  Key outcomes
                </h4>
                <ul className="space-y-2">
                  {project.impact.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#A1A1AA]">
                      <span className="w-1 h-1 rounded-full bg-[#A1A1AA] mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap gap-2">
                {project.tech_stack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs text-[#A1A1AA] bg-white/[0.03] border border-white/10 px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
