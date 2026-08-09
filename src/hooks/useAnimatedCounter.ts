import { useState, useEffect } from 'react';

export function useAnimatedCounter(endValue: number, duration: number = 800, startImmediately: boolean = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startImmediately || endValue <= 0) {
      setCount(endValue);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(easedProgress * endValue));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [endValue, duration, startImmediately]);

  return count;
}
