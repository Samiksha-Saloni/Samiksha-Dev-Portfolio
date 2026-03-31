'use client';

import { Code2 } from 'lucide-react';
import { getTechIcon } from '@/lib/techIcons';

const KEY_TECH = [
  'TypeScript',
  'Next.js',
  'React',
  'Node.js',
  'Socket.io',
  'PostgreSQL',
  'MySQL',
  'Python',
  'DSA',
  'REST APIs',
  'Real-time Systems',
  'ML'
];

function MarqueeStrip() {
  return (
    <div className="flex shrink-0 items-center gap-8">
      {KEY_TECH.map((tech) => {
        const Icon = getTechIcon(tech);
        return (
          <span
            key={tech}
            className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur-sm"
          >
            {Icon ? (
              <Icon className="h-4 w-4 shrink-0 text-slate-300" aria-hidden />
            ) : (
              <Code2 className="h-4 w-4 shrink-0 text-slate-500" aria-hidden />
            )}
            {tech}
          </span>
        );
      })}
    </div>
  );
}

export function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 py-4">
      <div className="flex w-max animate-marquee items-center gap-8">
        <MarqueeStrip />
        <MarqueeStrip />
      </div>
    </section>
  );
}
