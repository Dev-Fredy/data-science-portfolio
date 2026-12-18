import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/projects";
import { getMediumArticles } from "@/lib/medium";

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.slice(0, 3);
  const articles = await getMediumArticles();
  const latestArticles = articles.slice(0, 2);

  const capabilities = [
    {
      title: "Data Science & ML",
      body: "Predictive modeling, statistical analysis, and evaluation pipelines built on Python and SQL.",
    },
    {
      title: "AI Systems & RAG",
      body: "Retrieval-augmented generation with strict citation enforcement and injection resistance.",
    },
    {
      title: "Full-Stack Data Apps",
      body: "Containerized APIs and clean UIs that ship models out of notebooks and into production.",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-20 md:pt-28 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FAFAFA] leading-[1.05]">
              Fredy
            </h1>

            <p className="text-xl text-[#FAFAFA] font-medium">
              Hi there! I am a Data Scientist and AI Systems Engineer
            </p>

            <p className="text-lg text-[#A1A1AA] leading-relaxed max-w-xl">
              I like to visualize data, make predictive models and tell stories
              through blogs
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-[#FAFAFA] text-[#09090B] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-200 transition-colors"
              >
                View My Projects <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/[0.08] bg-white/[0.03] text-[#FAFAFA] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-white/[0.06] transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/[0.08] rounded-2xl p-2 bg-white/[0.02]">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5">
                <Image
                  src="/profile.jpg"
                  alt="Fredy Kiprotich Langat"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="max-w-5xl mx-auto px-6 py-20 border-t border-white/[0.08]">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FAFAFA]">
              Featured projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm text-[#A1A1AA] hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
          >
            View all projects <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((project) => (
            <div
              key={project.id}
              className="border border-white/[0.08] rounded-2xl p-8 bg-white/[0.02] hover:border-white/20 transition-colors flex flex-col"
            >
              <span className="text-xs text-[#A1A1AA] uppercase tracking-wider mb-3">
                {project.category}
              </span>
              <h3 className="text-xl font-semibold text-[#FAFAFA] mb-3">
                {project.title}
              </h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 line-clamp-3">
                {project.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                {project.tech_stack.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs text-[#A1A1AA] bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20 border-t border-white/[0.08]">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FAFAFA]">
              Core capabilities
            </h2>
          </div>
          <Link
            href="/about"
            className="text-sm text-[#A1A1AA] hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
          >
            More about me <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02]"
            >
              <h3 className="text-base font-semibold text-[#FAFAFA] mb-3">
                {cap.title}
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {cap.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20 border-t border-white/[0.08]">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#FAFAFA]">
              Latest writing
            </h2>
          </div>
          <Link
            href="/writing"
            className="text-sm text-[#A1A1AA] hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
          >
            Read all articles <ArrowRight size={14} />
          </Link>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
          {latestArticles.map((article, index) => (
            <article key={index} className="py-8">
              <div className="flex flex-col md:flex-row gap-6">
                {article.thumbnail && (
                  <div className="w-full md:w-56 shrink-0 aspect-video rounded-xl border border-white/[0.08] overflow-hidden bg-white/[0.02]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.thumbnail}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-3 min-w-0 flex-1">
                  <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
                    <time dateTime={article.pubDate}>
                      {article.formattedDate}
                    </time>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>{article.readTime}</span>
                  </div>

                  <a
                    href={article.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-start justify-between gap-4"
                  >
                    <h3 className="text-xl font-semibold text-[#FAFAFA] tracking-tight group-hover:text-emerald-400 transition-colors">
                      {article.title}
                    </h3>
                    <ArrowUpRight
                      size={20}
                      className="text-[#A1A1AA] group-hover:text-emerald-400 transition-colors shrink-0 mt-1"
                    />
                  </a>

                  <p className="text-[#A1A1AA] leading-relaxed max-w-3xl">
                    {article.excerpt}
                  </p>

                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {article.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs text-[#A1A1AA] bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
