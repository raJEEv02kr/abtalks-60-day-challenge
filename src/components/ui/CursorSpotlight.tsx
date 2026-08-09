import React, { useEffect, useState } from 'react';

interface CursorSpotlightProps {
  containerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

export const CursorSpotlight: React.FC<CursorSpotlightProps> = ({ className = '' }) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Disable on touch / mobile or reduced-motion
    const mediaTouch = window.matchMedia('(pointer: coarse)');
    const mediaReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (mediaTouch.matches || mediaReducedMotion.matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (isMobile || !isHovered) return null;

  return (
    <div
      className={`fixed pointer-events-none -z-0 transition-opacity duration-500 rounded-full bg-radial from-[#2563EB]/10 via-[#3B82F6]/3 to-transparent blur-2xl ${className}`}
      style={{
        width: '320px',
        height: '320px',
        left: `${position.x - 160}px`,
        top: `${position.y - 160}px`,
      }}
    />
  );
};
