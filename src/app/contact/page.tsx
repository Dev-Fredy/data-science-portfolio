import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import CopyEmail from "./CopyEmail";

export const metadata: Metadata = {
  title: "Contact | Fredy Langat",
  description: "Get in touch with Fredy Kiprotich Langat for data science and AI engineering roles.",
};

const EMAIL = "your-email@example.com";

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm text-[#A1A1AA] mb-2">Get in touch</p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#FAFAFA] mb-6">
          Let's talk.
        </h1>
        <p className="text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
          I'm currently open to Data Science, Machine Learning, and AI Engineering roles. If you're building something data-heavy, I'd like to hear about it.
        </p>
      </div>

      <div className="border border-white/[0.08] rounded-2xl p-8 bg-white/[0.02] mb-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-sm text-[#FAFAFA] font-medium">
            Available for Data Science, ML, and AI Engineering roles
          </span>
        </div>

        <p className="text-sm text-[#A1A1AA] mb-6 leading-relaxed">
          The fastest way to reach me is email. I usually reply within a day.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <CopyEmail email={EMAIL} />
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 border border-white/[0.08] bg-white/[0.03] text-[#FAFAFA] px-5 py-2.5 rounded-md text-sm font-medium hover:bg-white/[0.06] transition-colors"
          >
            Send an email
            <ArrowUpRight size={14} className="opacity-50" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="https://github.com/Dev-Fredy"
          target="_blank"
          rel="noreferrer"
          className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02] hover:border-white/20 transition-colors group"
        >
          <div className="flex items-start justify-between mb-3">
            <GithubIcon size={20} className="text-[#A1A1AA]" />
            <ArrowUpRight size={16} className="text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <h3 className="text-base font-semibold text-[#FAFAFA] mb-1">GitHub</h3>
          <p className="text-sm text-[#A1A1AA]">github.com/Dev-Fredy</p>
        </a>

        <a
          href="https://linkedin.com/in/your-profile"
          target="_blank"
          rel="noreferrer"
          className="border border-white/[0.08] rounded-2xl p-6 bg-white/[0.02] hover:border-white/20 transition-colors group"
        >
          <div className="flex items-start justify-between mb-3">
            <LinkedinIcon size={20} className="text-[#A1A1AA]" />
            <ArrowUpRight size={16} className="text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <h3 className="text-base font-semibold text-[#FAFAFA] mb-1">LinkedIn</h3>
          <p className="text-sm text-[#A1A1AA]">linkedin.com/in/your-profile</p>
        </a>
      </div>
    </section>
  );
}
