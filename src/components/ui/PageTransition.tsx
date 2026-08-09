import React from 'react';
import { motion } from 'motion/react';
import { pageFadeVariants, MOTION_EASING } from '../../lib/motionTokens';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageFadeVariants}
      transition={{ duration: 0.22, ease: MOTION_EASING }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
