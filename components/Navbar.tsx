'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { useScrollSpy } from '@/lib/useScrollSpy';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useScrollSpy(SECTIONS.map((s) => s.id));

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -88;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      <div
        className={`transition-colors duration-300 border-b ${
          isScrolled
            ? 'border-white/10 bg-black/60 backdrop-blur-2xl'
            : 'border-transparent bg-black/0 backdrop-blur-0'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8">
          <button
            onClick={() => handleClick("hero")}
            className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-tr from-accent-purple to-accent-blue text-xs font-bold text-white shadow-soft-glow">
              <Code2 className="h-4 w-4" aria-hidden />
            </span>
            <div className="flex flex-col items-start">
              <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Portfolio
              </span>
              <span className="text-sm leading-tight">
                Samiksha | Full Stack &amp; ML
              </span>
            </div>
          </button>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-1 py-1 text-xs text-slate-300 shadow-card md:flex">
            {SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`group relative rounded-full px-3 py-1.5 transition-colors duration-300 ${
                    isActive
                      ? "text-slate-50"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px origin-left rounded-full bg-gradient-to-r from-accent-purple to-accent-blue transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => handleClick("contact")}
              className="rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue px-3 py-1.5 text-xs font-medium text-white shadow-soft-glow transition-transform duration-200 hover:-translate-y-0.5"
            >
              Let&apos;s talk
            </button>
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-slate-100"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="flex flex-col gap-1.5">
                <span className="h-0.5 w-4 rounded-full bg-slate-100" />
                <span className="h-0.5 w-4 rounded-full bg-slate-100" />
              </div>
            </button>
          </div>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-white/10 bg-black/80 px-4 pb-4 pt-2 text-sm text-slate-200 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1">
              {SECTIONS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
                      isActive ? "bg-white/10 text-slate-50" : "text-slate-300"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}

