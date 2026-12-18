import { supabase } from "./supabase";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  impact: string[];
  tech_stack: string[];
  github_url: string | null;
  live_url: string | null;
  isFeatured: boolean;
};

export const fallbackProjects: Project[] = [
  {
    id: "1",
    title: "Production RAG & LLM Systems Suite",
    category: "AI Infrastructure",
    description:
      "A production-grade LLM framework designed for reliability and security. Solves the hallucination and prompt-injection problem in enterprise RAG applications.",
    impact: [
      "Strict citation enforcement",
      "Retrieval-injection resistance",
      "Human-in-the-loop approval gates",
      "Automated evaluation harnesses",
    ],
    tech_stack: ["Python", "FastAPI", "Docker", "OpenAI / Llama"],
    github_url: "https://github.com/Dev-Fredy/AI_Systems",
    live_url: null,
    isFeatured: true,
  },
  {
    id: "2",
    title: "Real-Time Blind Navigation Assistant",
    category: "Computer Vision",
    description:
      "Android application providing low-latency spatial awareness for visually impaired users through real-time camera frame analysis.",
    impact: [
      "Real-time obstacle detection",
      "Low-latency audio feedback loop",
      "On-device edge processing",
    ],
    tech_stack: ["Android", "Computer Vision", "Voice AI"],
    github_url: null,
    live_url: null,
    isFeatured: false,
  },
  {
    id: "3",
    title: "ParkFlow Smart Mobility Platform",
    category: "Mobile & Geospatial",
    description:
      "A full-stack mobility solution for real-time parking availability and mobile payments, avoiding expensive third-party map APIs.",
    impact: [
      "Geospatial parking indexing",
      "M-Pesa payment integration",
      "Map rendering without billing overhead",
    ],
    tech_stack: ["Kotlin", "Supabase", "OpenStreetMap", "M-Pesa"],
    github_url: null,
    live_url: null,
    isFeatured: false,
  },
  {
    id: "4",
    title: "Zero Day Finance Analytics",
    category: "Data & Fintech",
    description:
      "A personal cash-flow tracking platform focused on relational database design and financial data analytics.",
    impact: [
      "Relational database architecture",
      "Cash-flow visualization",
      "Cross-platform mobile sync",
    ],
    tech_stack: ["Node.js", "Express", "MySQL", "Android"],
    github_url: null,
    live_url: null,
    isFeatured: false,
  },
];

export async function getProjects(): Promise<Project[]> {
  "use cache";

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return fallbackProjects;
  }

  return data.map((p, index) => ({
    id: p.id,
    title: p.title,
    category: p.tech_stack?.[0] || "Engineering",
    description: p.description || "A project in active development.",
    impact: p.impact || [
      "Production architecture implemented",
      "Optimized data pipeline",
      "Tested and deployed",
    ],
    tech_stack: p.tech_stack || [],
    github_url: p.github_url || null,
    live_url: p.live_url || null,
    isFeatured: index === 0,
  }));
}
