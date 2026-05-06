"use client";

import { useEffect, useState } from "react";
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/[0.86] text-white backdrop-blur-xl">
      <a href="#home" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#home" className="flex flex-col leading-tight">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-mint">Nagul Shaik</span>
          <span className="text-xs text-slate-300">Financial Data Analyst</span>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-200 transition hover:text-mint">
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
            <Linkedin className="h-5 w-5" aria-hidden />
          </a>
          <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
            <Github className="h-5 w-5" aria-hidden />
          </a>
          <button className="icon-link" onClick={() => setDark((value) => !value)} aria-label="Toggle color theme">
            {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
          </button>
          <a className="nav-resume" href={profile.resume} download>
            <Download className="h-4 w-4" aria-hidden />
            Resume
          </a>
        </div>

        <button className="icon-link lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open navigation menu">
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink px-5 py-4 lg:hidden">
          <div className="grid gap-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-md px-3 py-3 text-slate-200 hover:bg-white/[0.08]" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile">
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
              <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="Open GitHub profile">
                <Github className="h-5 w-5" aria-hidden />
              </a>
              <button className="icon-link" onClick={() => setDark((value) => !value)} aria-label="Toggle color theme">
                {dark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
              </button>
              <a className="nav-resume" href={profile.resume} download>
                <Download className="h-4 w-4" aria-hidden />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
