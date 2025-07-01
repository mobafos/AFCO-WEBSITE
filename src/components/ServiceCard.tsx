'use client';

import type { LucideProps } from 'lucide-react';
import { 
  Landmark, Scale, Calculator, Users, Presentation, Lightbulb, 
  BookOpen, ShieldCheck, FileSignature 
} from 'lucide-react';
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
  Landmark,
  Scale,
  Calculator,
  Users,
  Presentation,
  Lightbulb,
  BookOpen,
  ShieldCheck,
  FileSignature,
};

interface ServiceCardProps {
  icon: keyof typeof icons;
  title: string;
  description: string;
  animationDelay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: iconName, title, description, animationDelay = 0 }) => {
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
        "group sh02 bg-card p-8 md:p-10 rounded-lg border border-border shadow-md text-center flex flex-col items-center hover:bg-primary hover:shadow-[0_0_25px_hsl(var(--primary)/0.4)] transition-all duration-300 transform [transform-style:preserve-3d]",
        "opacity-0",
        isVisible && "animate-fade-in-up",
        "hover:[transform:translateY(-8px)_scale(1.1)_rotateY(15deg)]"
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="relative mb-6 md:mb-8">
        <div className="bg-muted rounded-full p-6 transition-all duration-300 ease-in-out group-hover:bg-accent">
            <Icon className="w-10 h-10 text-primary transition-all duration-300 ease-in-out group-hover:text-accent-foreground group-hover:scale-110" />
        </div>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground group-hover:text-primary-foreground mb-6 max-w-xs text-sm md:text-base">
        {description}
      </p>
      <a href="#" className="inline-block text-muted-foreground font-bold group-hover:text-primary-foreground mt-auto text-sm md:text-base transition-all duration-300 group-hover:scale-105">
        Learn More &gt;
      </a>
    </div>
  );
};

export default ServiceCard;
