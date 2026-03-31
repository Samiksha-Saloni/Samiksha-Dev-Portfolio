'use client';

import { motion } from 'framer-motion';
import { Users, Heart, Presentation } from 'lucide-react';
import { fadeUp, staggerContainer, scaleHover, blurIn } from '@/lib/motion';

const ITEMS = [
  {
    title: 'GDSC Core Member',
    icon: Users,
    body: 'Planned and ran sessions on web, cloud, and problem-solving — picking topics and building example projects attendees could extend.',
    meta: 'Technical community · Peer learning'
  },
  {
    title: 'Youth for Seva Volunteer',
    icon: Heart,
    body: 'Contributed structure to local volunteering efforts — a reminder that systems thinking matters well beyond tech.',
    meta: 'Empathy · Ownership'
  },
  {
    title: 'Workshops & Mentoring',
    icon: Presentation,
    body: 'Organised 4+ workshops for 100+ participants on Git, web dev basics, and turning DSA skills into better systems thinking.',
    meta: '100+ participants · 4+ events'
  }
];

export function Leadership() {
  return (
    <section
      id="leadership"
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
            Leadership & community
          </motion.p>
          <motion.h2
            variants={blurIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="section-title"
          >
            I like being around people who are building things.
          </motion.h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
            Community work keeps me grounded — the best engineering is shaped by people with different constraints and goals.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid gap-4 md:grid-cols-3"
        >
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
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
                  className="glass-card h-full border-white/10 bg-black/55 p-5"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 text-accent-purple/90">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-50 md:text-base">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 md:text-sm">{item.body}</p>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">{item.meta}</p>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
