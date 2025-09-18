
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface AnimatedHeadlineProps {
  text: string;
  className?: string;
  baseDelay?: number;
}

const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({ text, className, baseDelay = 0.4 }) => {
  return (
    <h1
      className={cn(
        'font-headline text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6',
        className
      )}
    >
      {text}
    </h1>
  );
};

export default AnimatedHeadline;
