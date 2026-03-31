'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, scaleHover, blurIn } from '@/lib/motion';

const ACHIEVEMENTS = [
  { label: 'DSA problems solved',     value: 400,  suffix: '+', description: 'Arrays, graphs, DP, and more' },
  { label: 'Projects shipped',         value: 3,    suffix: '',  description: 'With real users and feedback loops' },
  { label: 'Concurrent users tested',  value: 50,   suffix: '+', description: 'On real-time Socket.io systems' },
  { label: 'Current CGPA',             value: 8.66, suffix: '',  description: 'Consistent academic effort' },
];

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

function StatCard({ label, value, suffix, description }: (typeof ACHIEVEMENTS)[number]) {
  const counted = useCountUp(value);
  const display = Number.isInteger(value) || value >= 100
    ? Math.round(counted)
    : Math.round(counted * 100) / 100;

  return (
    <motion.div
      variants={scaleHover}
      initial="rest"
      whileHover="hover"
      className="glass-card flex h-full flex-col justify-between border-white/10 bg-black/55 p-5"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-50">{display}{suffix}</p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-400">{description}</p>
    </motion.div>
  );
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-6 lg:px-8 lg:pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-8"
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <motion.p
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-heading"
          >
            Signal, not noise
          </motion.p>
          <motion.h2
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-title"
          >
            Numbers that describe my practice.
          </motion.h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
            Hours of debugging, iteration, and real-world feedback — not vanity metrics.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <StatCard {...item} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
