import type { Variants } from 'framer-motion';

const easePremium: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

export const pageFadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: easePremium },
  },
};

// Used for hero text so it feels like a subtle, premium slide-up.
export const heroText: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.12 * i, ease: easePremium },
  }),
};

// Entry animation for the profile image (scale-in).
export const heroProfileScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easePremium },
  },
};

// Projects only: slightly lift + shadow enhancement.
export const projectCardHover: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: '0 0 0 rgba(0,0,0,0)',
  },
  hover: {
    y: -6,
    scale: 1.01,
    boxShadow: '0 26px 80px rgba(15, 23, 42, 0.95)',
    transition: { duration: 0.45, ease: easePremium },
  },
};

