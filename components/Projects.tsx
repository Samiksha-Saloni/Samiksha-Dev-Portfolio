'use client';

import { motion } from 'framer-motion';
import { MapPin, Library, Users, Github, ExternalLink } from 'lucide-react';
import { fadeUp, staggerContainer, blurIn } from '@/lib/motion';
import { getTechIcon } from '@/lib/techIcons';
import { projectCardHover } from '@/lib/animations';

type Project = {
  name: string;
  headline: string;
  problem: string;
  solution: string;
  tech: string[];
  metrics: string[];
};

const PROJECT_ICONS = [MapPin, Library, Users] as const;

const PROJECTS: Project[] = [
  {
    name: 'Taxi Driver Web App',
    headline: 'Real-time fleet visibility with ML-assisted ETAs.',
    problem: 'No unified view of live driver locations caused dropped rides and poor ETA accuracy.',
    solution: 'Socket.io broadcasts per-driver location to a Google Maps layer; an ML model surfaces accurate ETAs and flags risky delays.',
    tech: ['React', 'Node.js', 'Socket.io', 'Google Maps API', 'REST APIs', 'Basic ML model'],
    metrics: [
      '50+ concurrent users — stable real-time updates',
      '15–20% better ETA accuracy vs distance-only baseline',
    ]
  },
  {
    name: 'Library DBMS',
    headline: 'Transaction-safe, query-efficient library management.',
    problem: 'Manual processes caused inconsistent records, duplicate entries, and slow lookup queries.',
    solution: '3NF relational schema in MySQL, JDBC-backed core flows, with indices and prepared statements on hot paths.',
    tech: ['Java', 'MySQL', 'JDBC', '3NF', 'SQL indexing'],
    metrics: [
      '30% faster average query time on key operations',
      'Zero record duplication via carefully designed constraints',
    ]
  },
  {
    name: 'Student Recruitment Portal',
    headline: 'Structured hiring pipeline for students and recruiters.',
    problem: 'Recruitment spread across emails and sheets made eligibility checks and stage tracking error-prone.',
    solution: 'Role-based portal (admin, recruiter, student) with REST APIs encoding eligibility rules, job posting, and shortlisting workflows.',
    tech: ['React', 'Node.js/Express', 'REST APIs', 'Role-based access control', 'SQL'],
    metrics: [
      'Centralised coordination — eliminated email-chain tracking',
      'Full audit trail for every action in the pipeline',
    ]
  }
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-6 lg:px-8 lg:pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-8"
      >
        <motion.div variants={fadeUp} className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <motion.p
              variants={blurIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="section-heading"
            >
              Featured work
            </motion.p>
            <motion.h2
              variants={blurIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="section-title"
            >
              Real-time tracking to transactional systems.
            </motion.h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-400 md:text-sm">
            Projects where I practised trade-offs — real-time vs consistency, speed vs maintainability.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.map((project, index) => {
            const ProjectIcon = PROJECT_ICONS[index];
            return (
              <motion.article
                key={project.name}
                variants={fadeUp}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <motion.div
                  variants={projectCardHover}
                  initial="rest"
                  whileHover="hover"
                  className="glass-card flex h-full flex-col border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5"
                >
                  <header className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-300">
                          <ProjectIcon className="h-4 w-4" />
                        </span>
                        <h3 className="text-sm font-semibold text-slate-50 md:text-base">{project.name}</h3>
                      </div>
                      {index === 0 && (
                        <span className="badge-pill bg-gradient-to-r from-accent-purple/80 to-accent-blue/80 text-[10px] uppercase tracking-[0.18em] text-white">
                          Flagship
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-300 md:text-sm">{project.headline}</p>
                  </header>

                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300 md:text-sm">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Problem</p>
                      <p className="mt-1">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Solution</p>
                      <p className="mt-1">{project.solution}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => {
                      const TechIcon = getTechIcon(t);
                      return (
                        <span
                          key={t}
                          className="badge-pill flex items-center gap-1.5 bg-white/5 text-[11px] text-slate-200"
                        >
                          {TechIcon && <TechIcon className="h-3 w-3 shrink-0 text-slate-400" aria-hidden />}
                          {t}
                        </span>
                      );
                    })}
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-300 md:text-[13px]">
                    {project.metrics.map((m) => (
                      <li key={m} className="flex gap-2">
                        <span className="mt-1 h-1 w-1 rounded-full bg-emerald-400 shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <button className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-medium text-slate-50 transition-colors hover:bg-white/20">
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </button>
                    <button className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/25 px-3 py-1.5 font-medium text-slate-200 transition-colors hover:border-accent-blue/60 hover:text-slate-50">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live demo
                      <span className="text-[11px] text-slate-400">(soon)</span>
                    </button>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
