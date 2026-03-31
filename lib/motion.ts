import { Variants } from 'framer-motion';

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.15 * i,
      ease: [0.21, 0.47, 0.32, 0.98]
    }
  })
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05
    }
  }
};

export const scaleHover: Variants = {
  rest: { scale: 1, y: 0, boxShadow: '0 18px 45px rgba(15,23,42,0.85)' },
  hover: {
    scale: 1.02,
    y: -4,
    boxShadow: '0 26px 70px rgba(15,23,42,0.95)',
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 22
    }
  }
};

export const blurIn: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }
  }
};

