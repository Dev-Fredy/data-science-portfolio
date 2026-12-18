import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Fredy Langat",
  description: "Background, education, and experience of Fredy Kiprotich Langat.",
};

const stack = [
  {
    title: "Data Science & ML",
    items: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Predictive Modeling", "SQL", "MySQL"],
  },
  {
    title: "AI Systems & RAG",
    items: ["RAG Pipelines", "LLM Evaluation", "OpenAI API", "Llama APIs", "Citation Enforcement", "FastAPI"],
  },
  {
    title: "Backend & APIs",
    items: ["FastAPI", "Docker", "Node.js", "Express", "REST APIs", "Supabase", "Git", "Linux"],
  },
  {
    title: "Frontend & Mobile",
    items: ["Next.js", "TypeScript", "Tailwind CSS", "Kotlin", "Jetpack Compose", "Figma"],
  },
];

export default function AboutPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm text-[#A1A1AA] mb-2">Background</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#FAFAFA] mb-6">
          About
        </h1>
        <p className="text-lg text-[#A1A1AA] leading-relaxed max-w-3xl">
          I'm a Data Scientist and AI Systems Engineer focused on moving models out of notebooks and into production. My work spans data pipelines, retrieval-augmented generation, and full-stack applications.
        </p>
      </div>

      <div className="space-y-16">
        {/* Education */}
        <div>
          <h2 className="text-2xl font-semibold text-[#FAFAFA] mb-6">Education</h2>
          <div className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
              <h3 className="text-lg font-semibold text-[#FAFAFA]">
                BSc. Information Technology
              </h3>
              <span className="text-sm text-[#A1A1AA]">University of Kabianga</span>
            </div>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Specialized in data science, AI engineering, and full-stack data applications.
            </p>
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-2xl font-semibold text-[#FAFAFA] mb-6">Experience</h2>
          <div className="space-y-4">
            <div className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                <h3 className="text-lg font-semibold text-[#FAFAFA]">
                  ICT Attachment
                </h3>
                <span className="text-sm text-[#A1A1AA]">County Government of Kericho</span>
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Database administration, IT infrastructure support, and end-user technical assistance across county departments.
              </p>
            </div>

            <div className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                <h3 className="text-lg font-semibold text-[#FAFAFA]">
                  IBM Data Science Specialization
                </h3>
                <span className="text-sm text-[#A1A1AA]">In progress</span>
              </div>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Ongoing coursework covering statistical analysis, machine learning, and applied data science methodology.
              </p>
            </div>
          </div>
        </div>

        {/* Stack */}
        <div>
          <h2 className="text-2xl font-semibold text-[#FAFAFA] mb-6">Technical Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stack.map((group) => (
              <div key={group.title} className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02]">
                <h3 className="text-base font-semibold text-[#FAFAFA] mb-4">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, i) => (
                    <span
                      key={i}
                      className="text-xs text-[#A1A1AA] bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
