export const MOTION_EASING = [0.22, 1, 0.36, 1] as const;

export const motionTokens = {
  duration: {
    micro: 0.15,
    normal: 0.25,
    medium: 0.4,
    slow: 0.6,
    ambient: 10,
  },
  easing: {
    default: MOTION_EASING,
    easeOut: [0, 0, 0.2, 1] as const,
    spring: { type: 'spring', stiffness: 350, damping: 25 },
  },
  transition: {
    default: { duration: 0.25, ease: MOTION_EASING },
    staggerFast: { staggerChildren: 0.06 },
    staggerMedium: { staggerChildren: 0.1 },
  },
};

export const pageFadeVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

export const heroContainerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const heroItemVariants = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: MOTION_EASING },
  },
};
