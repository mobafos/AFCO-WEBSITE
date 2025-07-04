'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string;
  author: string;
  role?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  author,
  role,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'break-inside-avoid bg-background p-6 rounded-xl shadow-lg flex flex-col transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-primary/20',
        className
      )}
      {...props}
    >
      <div className="flex-grow">
        <p className="text-base text-muted-foreground font-body">
          “{quote}”
        </p>
      </div>
      <footer className="mt-6 text-right">
        <p className="font-bold text-foreground font-headline">{author}</p>
        {role && <p className="text-sm text-muted-foreground font-body italic">{role}</p>}
      </footer>
    </div>
  );
};

export default TestimonialCard;
