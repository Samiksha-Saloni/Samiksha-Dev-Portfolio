'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="fixed left-0 right-0 top-0 z-50 h-0.5 overflow-hidden bg-white/5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-accent-purple to-accent-blue"
        style={{ scaleX }}
      />
    </div>
  );
}
