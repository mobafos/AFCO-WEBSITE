'use client';

import type { LucideProps } from 'lucide-react';
import { Settings, Award, TrendingUp } from 'lucide-react';
import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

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

const icons = {
  Settings,
  Award,
  TrendingUp,
};

interface ServiceCardProps {
  icon: keyof typeof icons;
  number: string;
  title: string;
  description: string;
  animationDelay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: iconName, number, title, description, animationDelay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });
  const Icon = icons[iconName];

  if (!Icon) {
    return null;
  }

  return (
    <div 
      ref={ref}
      className={cn(
        "bg-card p-8 md:p-10 rounded-lg border border-border shadow-md text-center flex flex-col items-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300",
        "opacity-0",
        isVisible && "animate-fade-in-up"
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="relative mb-6 md:mb-8">
        <div className="bg-muted rounded-full p-6">
            <Icon className="w-10 h-10 text-primary" />
        </div>
        <div className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border-2 border-card">
          {number}
        </div>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-xs text-sm md:text-base">
        {description}
      </p>
      <a href="#" className="text-primary font-bold hover:underline mt-auto text-sm md:text-base">
        Read More &gt;
      </a>
    </div>
  );
};

export default ServiceCard;
