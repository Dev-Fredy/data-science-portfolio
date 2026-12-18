import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getMediumArticles } from "@/lib/medium";

export const metadata: Metadata = {
  title: "Writing | Fredy Langat",
  description:
    "Technical writing on data science, AI systems, and production ML.",
};

export default async function WritingPage() {
  const articles = await getMediumArticles();

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm text-[#A1A1AA] mb-2">Technical writing</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#FAFAFA] mb-4">
          Articles
        </h1>
        <p className="text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
          Articles on data science, AI systems, and the gap between a working
          model and a shipped product.
        </p>
      </div>

      <div className="flex flex-col divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
        {articles.map((article, index) => (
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
                  <h2 className="text-xl md:text-2xl font-semibold text-[#FAFAFA] tracking-tight group-hover:text-emerald-400 transition-colors">
                    {article.title}
                  </h2>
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
  );
}
