import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export const AnimatedCounter = ({ value, duration = 1200 }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    // Extract numerical target value (e.g., "6+" -> 6, "1+" -> 1)
    const target = parseInt(value) || 0;
    if (target === 0) {
      setCount(0);
      return;
    }

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Interpolate count value based on animation progress
      const currentCount = Math.floor(progress * target);
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    window.requestAnimationFrame(step);
  }, [inView, value, duration]);

  // Extract non-numerical characters as suffix (e.g., "+", " Year", " Apps")
  const suffix = value.toString().replace(/^[0-9]+/, '');

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
