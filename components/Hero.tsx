'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from "framer-motion";
import { heroProfileScale, heroText } from "@/lib/animations";
import { useTypewriter } from "@/lib/useTypewriter";
import { useScramble } from "@/lib/useScramble";

const TYPED_LINE = "building scalable real-time systems.";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { display: typedText, isComplete } = useTypewriter(TYPED_LINE, {
    speed: 42,
    delay: 800,
    loop: false,
  });
  const scrambledWord = useScramble("Engineer", {
    delay: 400,
    duration: 500,
    stepMs: 35,
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 pb-20 pt-10 md:min-h-[88vh] md:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 md:flex-row md:items-start">

        {/* LEFT */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 flex-1 space-y-6"
        >
          <motion.p
            custom={0}
            variants={heroText}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-slate-300 backdrop-blur-xl"
          >
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue" />
            Full Stack · Real-time Systems · ML
          </motion.p>

          <motion.h1
            custom={1}
            variants={heroText}
            className="text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            Samiksha,
            <span className="block bg-gradient-to-r from-accent-purple via-sky-400 to-accent-blue bg-clip-text text-transparent">
              Full Stack {scrambledWord}
            </span>
            <span className="inline-block min-h-[1.2em]">
              {typedText}
              <span
                className={`ml-0.5 inline-block h-[0.9em] w-0.5 align-middle bg-gradient-to-b from-accent-purple to-accent-blue ${isComplete ? "animate-pulse opacity-70" : "animate-none"}`}
                aria-hidden
              />
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={heroText}
            className="max-w-md text-sm leading-relaxed text-slate-300 md:text-base"
          >
            I design and ship fast, production-ready web experiences — from
            socket-driven dashboards to ML-assisted decision systems.
          </motion.p>

          <motion.div
            custom={3}
            variants={heroText}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-tr from-accent-purple to-accent-blue px-5 py-2.5 text-sm font-medium text-white shadow-soft-glow transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.04]"
            >
              View Projects
              <span className="translate-x-0 transition-transform group-hover:translate-x-0.5">↗</span>
            </button>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2.5 text-sm font-medium text-slate-100 shadow-card transition-all duration-200 hover:border-accent-purple/60 hover:scale-[1.03]"
            >
              Contact Me
            </button>
            <a
              href="/ResumeOnePage.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-accent-blue/60 hover:text-slate-50"
            >
              Resume <span className="text-slate-500">· PDF</span>
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={heroText}
            className="flex flex-wrap gap-3 pt-1 text-xs text-slate-400"
          >
            <span className="badge-pill">Real-time · Socket.io</span>
            <span className="badge-pill">Systems thinking</span>
            <span className="badge-pill">ML-assisted features</span>
          </motion.div>
        </motion.div>

        {/* RIGHT — profile + snapshot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.23, 0.45, 0.34, 0.98] }}
          className="relative mt-6 flex w-full flex-1 flex-col items-center gap-5 md:mt-0"
        >
          <motion.div
            variants={heroProfileScale}
            initial="hidden"
            animate="visible"
            className="relative mt-[55px] w-full max-w-sm shrink-0"
          >
            <motion.div
              animate={reduceMotion ? { y: 0 } : { y: [0, -8, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 4.8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
              }
              className="relative"
            >
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent-purple/50 to-accent-blue/50 opacity-60 blur-xl" />
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl ring-2 ring-white/10 ring-offset-2 ring-offset-[#050509]">
                <Image
                  src="/samikshaphoto.jpg"
                  alt="Samiksha — Full Stack Engineer"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 384px"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Snapshot card */}
          <div className="glass-card relative w-full max-w-sm overflow-hidden p-5">
            <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_center,_rgba(168,85,247,0.3),_transparent_60%)] blur-2xl" />
            <div className="absolute -bottom-10 -right-8 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.28),_transparent_60%)] blur-2xl" />
            <div className="relative space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-400">Snapshot</p>
                <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  Open to internships
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                <div className="space-y-1 rounded-2xl bg-black/35 p-3">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Stack</dt>
                  <dd>TypeScript · Next.js · Node · Postgres</dd>
                </div>
                <div className="space-y-1 rounded-2xl bg-black/35 p-3">
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-slate-500">Focus</dt>
                  <dd>DSA, real-time systems, observability</dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
