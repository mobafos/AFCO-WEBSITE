
'use client';

import React, { useState, useEffect, useRef } from 'react';

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
  duration?: number;
}

// Custom hook to detect when an element is visible on screen
const useIntersectionObserver = (
  ref: React.RefObject<HTMLElement>,
  options: IntersectionObserverInit
) => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIntersecting(true);
        observer.disconnect();
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return isIntersecting;
};

const StatItem: React.FC<StatItemProps> = ({ value, label, suffix = '', duration = 1000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = value;
      if (start === end) {
        setCount(end);
        return;
      };

      let startTime: number | null = null;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        
        // easeOutExpo easing function
        const easedProgress = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

        const currentCount = Math.floor(easedProgress * end);
        setCount(currentCount);

        if (progress < duration) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isVisible, value, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center sm:flex-1 transition-all duration-300 ease-in-out hover:scale-110 hover:drop-shadow-[0_0_15px_hsl(var(--primary)/0.6)]">
      <span className="font-body text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
        {count}{suffix}
      </span>
      <span className="font-body uppercase text-sm md:text-base text-gray-300 font-medium mt-1">{label}</span>
    </div>
  );
};

export default StatItem;
