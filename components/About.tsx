'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { fadeUp, scaleHover, staggerContainer, blurIn } from '@/lib/motion';

const HIGHLIGHTS = [
  {
    title: 'Backend Architecture',
    body: 'Designing schemas and data flows that keep latency predictable under load — balancing consistency, throughput, and developer ergonomics.',
    meta: 'Postgres · MySQL · API design'
  },
  {
    title: 'Real-Time Systems',
    body: 'Building socket-driven experiences where users see updates live — caring about connection strategies, payload design, and graceful degradation.',
    meta: 'WebSockets · Socket.io · Event-driven'
  },
  {
    title: 'Algorithmic Thinking',
    body: 'Every feature is an algorithms question: model it better, prune the search space, or cache safely. 400+ DSA problems keep my thinking sharp.',
    meta: 'Complexity-driven decisions'
  },
  {
    title: 'ML Integration',
    body: 'Shipping ML into products — feature pipelines, serving patterns, and making intelligence feel seamless rather than bolted on.',
    meta: 'Python · Basic ML workflows'
  }
];

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-6 md:px-6 lg:px-8 lg:pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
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
            Beyond the resume
          </motion.p>
          <motion.h2
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-title"
          >
            I like systems that stay calm under real users.
          </motion.h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
            CS undergrad who enjoys owning features end-to-end — from data model to the UI. My best work happens when a messy real-world workflow becomes a simple, reliable product.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
          <div className="glass-card flex items-center gap-4 border-white/10 p-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white/5">
              <Image
                src="/college-logo.svg"
                alt="NIE Mysore"
                width={56}
                height={56}
                unoptimized
                className="object-contain p-1.5"
              />
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                <GraduationCap className="h-4 w-4 text-accent-purple/80" />
                Education
              </p>
              <p className="mt-0.5 text-sm font-medium text-slate-100">B.Tech · Computer Science</p>
              <p className="text-xs text-slate-400">The National Institute of Engineering, Mysore</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-2 lg:gap-5"
        >
          {HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.div
                variants={scaleHover}
                initial="rest"
                whileHover="hover"
                whileTap="hover"
                className="glass-card h-full border-white/10 bg-gradient-to-b from-white/8 to-white/4 p-5"
              >
                <h3 className="text-sm font-semibold text-slate-50 md:text-base">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-sm">{item.body}</p>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">{item.meta}</p>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
