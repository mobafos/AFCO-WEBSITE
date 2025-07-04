'use client';

import React from 'react';
import { Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string;
  author: string;
  role?: string;
  isFadingOut?: boolean;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  role,
  isFadingOut,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'group relative break-inside-avoid bg-background p-6 rounded-xl shadow-lg flex flex-col',
        'transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-primary/20',
        'transition-opacity duration-500',
        isFadingOut ? 'opacity-0' : 'opacity-100',
        className
      )}
      {...props}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl" />
      <Quote className="absolute top-4 right-4 h-8 w-8 text-gray-200 transition-colors duration-300 group-hover:text-primary" />

      <div className="flex-grow pt-8">
        <p className="text-base text-gray-700 font-body leading-relaxed">
          “{quote}”
        </p>
      </div>

      <footer className="mt-6 pt-4 border-t border-gray-100 text-right">
        <p className="font-bold text-foreground font-headline">{author}</p>
        {role && <p className="text-sm text-muted-foreground font-body italic">{role}</p>}
      </footer>
    </div>
  );
};

export default TestimonialCard;
