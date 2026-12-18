"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "./icons/GithubIcon";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[#09090B]/90 backdrop-blur-md border-b border-white/[0.08]">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-semibold text-[#FAFAFA] tracking-tight text-base hover:text-emerald-400 transition-colors"
        >
          Fredy Langat
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                isActive(link.href)
                  ? "text-emerald-400"
                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Dev-Fredy"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
          >
            <GithubIcon size={16} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors p-2 -mr-2"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#09090B]/95 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2 text-sm transition-colors ${
                  isActive(link.href)
                    ? "text-emerald-400"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/Dev-Fredy"
              target="_blank"
              rel="noreferrer"
              className="py-2 text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors flex items-center gap-2"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
