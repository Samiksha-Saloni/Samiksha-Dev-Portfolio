'use client';

import { motion } from 'framer-motion';
import { Code2, Globe, Cpu, Brain } from 'lucide-react';
import { fadeUp, staggerContainer, scaleHover, blurIn } from '@/lib/motion';
import { getTechIcon } from '@/lib/techIcons';

const SKILLS = [
  {
    category: 'Programming',
    icon: Code2,
    items: ['TypeScript', 'Java', 'Python', 'C++', 'SQL'],
    highlight: 'Strong DSA & complexity awareness'
  },
  {
    category: 'Full Stack',
    icon: Globe,
    items: ['Next.js', 'React', 'Node.js', 'Express', 'REST APIs'],
    highlight: 'End-to-end feature ownership'
  },
  {
    category: 'Core CS',
    icon: Cpu,
    items: ['Data Structures & Algorithms', 'DBMS & 3NF', 'Operating Systems', 'Networking basics'],
    highlight: 'Fundamentals applied to product decisions'
  },
  {
    category: 'Machine Learning',
    icon: Brain,
    items: ['Python (NumPy, pandas)', 'Basic ML models', 'Feature engineering'],
    highlight: 'Pragmatic ML integration'
  }
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-6 lg:px-8 lg:pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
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
              Skill architecture
            </motion.p>
            <motion.h2
              variants={blurIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="section-title"
            >
              A stack tuned for real-time, data-heavy products.
            </motion.h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-400 md:text-sm">
            Battle-tested tools where it matters, modern DX on the frontend, and enough ML to make experiences meaningfully smarter.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {SKILLS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                variants={fadeUp}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.div
                  variants={scaleHover}
                  initial="rest"
                  whileHover="hover"
                  className="glass-card flex h-full flex-col border-white/10 bg-black/50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 text-accent-purple/90">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-sm font-semibold text-slate-50">{group.category}</h3>
                    </div>
                    <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue" />
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200 md:text-[13px]">
                    {group.items.map((item) => {
                      const TechIcon = getTechIcon(item);
                      return (
                        <li key={item} className="flex items-center gap-2">
                          {TechIcon ? (
                            <TechIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
                          ) : (
                            <span className="h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                          )}
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 text-[11px] text-slate-400">{group.highlight}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
