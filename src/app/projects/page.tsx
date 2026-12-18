import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import ProjectGrid from "./ProjectGrid";

export const metadata: Metadata = {
  title: "Projects | Fredy Langat",
  description: "Data science, AI systems, and full-stack data projects.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm text-[#A1A1AA] mb-2">Case studies</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#FAFAFA] mb-4">
          Projects
        </h1>
        <p className="text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
          Production systems, research projects, and data applications I've built. Filter by the tools and topics I work with most.
        </p>
      </div>

      <ProjectGrid projects={projects} />
    </section>
  );
}
