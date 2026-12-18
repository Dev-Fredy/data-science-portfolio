import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Terminal, Activity, Database, Cpu } from "lucide-react";
import DataSphere from "./DataSphere";

// Inline GitHub icon (brand icons were removed from lucide-react v1)
function GithubIcon({
  size = 16,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.27-1.7-1.27-1.7-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.07.78 2.16v3.21c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-dot-pattern">
      {/* Subtle 3D background at low opacity */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <DataSphere />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Typography & CTAs */}
        <div className="flex flex-col items-start gap-6">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-zinc-300">
              Available for AI & Data Roles
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAFAFA] leading-[1.1]">
            Fredy Kiprotich Langat — Building Production AI Systems & Data
            Pipelines
          </h1>

          {/* Value Prop */}
          <p className="text-lg text-[#A1A1AA] leading-relaxed max-w-lg">
            Specializing in Python, RAG architectures, and predictive modeling.
            I bridge the gap between complex data science and robust full-stack
            deployment.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4 mt-4">
            <Link
              href="#projects"
              className="flex items-center gap-2 bg-[#FAFAFA] text-[#09090B] px-5 py-2.5 rounded-md font-medium text-sm hover:bg-zinc-200 transition-colors"
            >
              View Projects <ArrowRight size={16} />
            </Link>
            <Link
              href="#contact"
              className="flex items-center gap-2 border border-white/10 bg-white/5 text-[#FAFAFA] px-5 py-2.5 rounded-md font-medium text-sm hover:bg-white/10 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Right Column: Bento Cards */}
        <div className="flex flex-col gap-4">
          {/* Profile Card */}
          <div className="glass-panel rounded-2xl p-2 flex items-center gap-4">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
              <Image
                src="/profile.jpg"
                alt="Fredy Kiprotich Langat"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col pr-2">
              <span className="font-mono text-xs text-cyan-400 mb-1">
                // PROFILE_MATCH
              </span>
              <h3 className="text-[#FAFAFA] font-semibold text-lg">
                Fredy Kiprotich Langat
              </h3>
              <p className="text-[#A1A1AA] text-sm">
                Data Scientist & AI Engineer
              </p>
            </div>
          </div>

          {/* System Telemetry Card */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-cyan-400" />
                <span className="font-mono text-sm text-[#FAFAFA]">
                  System Telemetry
                </span>
              </div>
              <span className="font-mono text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>{" "}
                LIVE
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <Cpu size={16} /> LLM Evaluation
                </div>
                <span className="font-mono text-xs text-[#FAFAFA] border border-white/10 px-2 py-0.5 rounded">
                  ACTIVE
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <Database size={16} /> Data Pipelines
                </div>
                <span className="font-mono text-xs text-[#FAFAFA] border border-white/10 px-2 py-0.5 rounded">
                  OPTIMIZED
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                  <Activity size={16} /> Full-Stack Deployment
                </div>
                <span className="font-mono text-xs text-[#FAFAFA] border border-white/10 px-2 py-0.5 rounded">
                  STABLE
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <a
                href="https://github.com/Dev-Fredy"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between text-sm text-[#A1A1AA] hover:text-cyan-400 transition-colors group"
              >
                <span className="flex items-center gap-2 font-mono">
                  <GithubIcon size={16} />
                  github.com/Dev-Fredy
                </span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
