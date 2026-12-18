import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090B]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div className="flex flex-col gap-3">
            <span className="font-semibold text-[#FAFAFA] tracking-tight text-base">
              Fredy Langat
            </span>
            <p className="text-[#A1A1AA] text-sm max-w-xs leading-relaxed">
              Data Scientist and AI Systems Engineer building production-ready
              data pipelines and ML systems.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-[#FAFAFA] font-medium mb-1">Navigate</span>
            <Link
              href="/"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              Projects
            </Link>
            <Link
              href="/writing"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              Writing
            </Link>
            <Link
              href="/about"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              Contact
            </Link>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="text-[#FAFAFA] font-medium mb-1">Elsewhere</span>
            <a
              href="https://github.com/Dev-Fredy"
              target="_blank"
              rel="noreferrer"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noreferrer"
              className="text-[#A1A1AA] hover:text-emerald-400 transition-colors w-fit"
            >
              LinkedIn
            </a>
            <span className="text-[#A1A1AA]">Nairobi</span>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© 2026 Fredy Langat. All rights reserved.</p>
          <p>Built with Next.js, Supabase & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
