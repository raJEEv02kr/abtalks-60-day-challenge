import React from 'react';
import { motion } from 'motion/react';

interface AtmosphericGlowProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  intensity?: 'subtle' | 'medium' | 'strong';
  animateDrift?: boolean;
}

export const AtmosphericGlow: React.FC<AtmosphericGlowProps> = ({
  className = '',
  size = 'md',
  intensity = 'subtle',
  animateDrift = true,
}) => {
  const sizeClasses = {
    sm: 'w-48 h-48 blur-2xl',
    md: 'w-72 h-72 blur-3xl',
    lg: 'w-96 h-96 blur-3xl',
    xl: 'w-[500px] h-[500px] blur-[120px]',
  }[size];

  const opacityClasses = {
    subtle: 'opacity-[0.07]',
    medium: 'opacity-[0.12]',
    strong: 'opacity-[0.18]',
  }[intensity];

  if (!animateDrift) {
    return (
      <div
        className={`absolute rounded-full bg-gradient-to-tr from-[#2563EB] to-[#60A5FA] pointer-events-none -z-10 ${sizeClasses} ${opacityClasses} ${className}`}
      />
    );
  }

  return (
    <motion.div
      animate={{
        scale: [1, 1.08, 0.96, 1],
        opacity: intensity === 'subtle' ? [0.06, 0.1, 0.05, 0.06] : [0.1, 0.15, 0.08, 0.1],
        x: [0, 15, -10, 0],
        y: [0, -12, 10, 0],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`absolute rounded-full bg-gradient-to-tr from-[#2563EB] to-[#3B82F6] pointer-events-none -z-10 ${sizeClasses} ${className}`}
    />
  );
};
