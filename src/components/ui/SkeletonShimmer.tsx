import React from 'react';

interface SkeletonShimmerProps {
  className?: string;
  count?: number;
}

export const SkeletonShimmer: React.FC<SkeletonShimmerProps> = ({ className = 'h-12 w-full', count = 1 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`bg-slate-200/60 rounded-xl relative overflow-hidden ${className}`}
        >
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_1.5s_infinite]" />
        </div>
      ))}
    </div>
  );
};
