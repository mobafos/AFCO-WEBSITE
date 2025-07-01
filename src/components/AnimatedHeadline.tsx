'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface AnimatedHeadlineProps {
  text: string;
  className?: string;
  baseDelay?: number;
}

const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({ text, className, baseDelay = 0.4 }) => {
  const words = text.split(' ');
  let charCount = 0;
  const stagger = 0.025; // delay between each character

  return (
    <h1
      className={cn(
        'font-headline text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6',
        className
      )}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block">
          {word.split('').map((char, charIndex) => {
            charCount++;
            // The animation is defined in tailwind.config.ts and globals.css
            return (
              <span
                key={charIndex}
                className="inline-block opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${baseDelay + charCount * stagger}s` }}
              >
                {char}
              </span>
            );
          })}
          {/* Add a space after each word except the last one */}
          {wordIndex < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </h1>
  );
};

export default AnimatedHeadline;
