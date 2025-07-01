'use client';

import {
  BookOpen, Calculator, FileSignature, Landmark, Lightbulb, Presentation, Scale, ShieldCheck, Users
} from 'lucide-react';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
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
  Landmark, Scale, Calculator, Users, Presentation, Lightbulb, BookOpen, ShieldCheck, FileSignature,
};

interface ServiceCardProps {
  icon: keyof typeof icons;
  title: string;
  description: string;
  animationDelay?: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: iconName, title, description, animationDelay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(cardRef, { threshold: 0.1 });
  
  const [isHovered, setIsHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const Icon = icons[iconName];
  if (!Icon) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xRotate = -12 * ((mouseY - height / 2) / height);
    const yRotate = 12 * ((mouseX - width / 2) / width);

    setRotate({ x: xRotate, y: yRotate });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const scale = isHovered ? 1.05 : 1;
  const transform = `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(${scale})`;
  
  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform,
        animationDelay: `${animationDelay}ms`,
      }}
      className={cn(
        "group bg-card p-8 md:p-10 rounded-lg border border-border shadow-md text-center flex flex-col items-center",
        "transition-transform duration-300 ease-out transform-preserve-3d",
        "hover:shadow-2xl hover:shadow-primary/30",
        "opacity-0",
        isVisible && "animate-fade-in-up"
      )}
    >
      <div className="relative mb-6 md:mb-8">
        <div className="bg-muted rounded-full p-6 transition-all duration-300 ease-in-out group-hover:bg-accent">
          <Icon className="w-10 h-10 text-primary transition-all duration-300 ease-in-out group-hover:text-accent-foreground group-hover:scale-110" />
        </div>
      </div>
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-xs text-sm md:text-base">
        {description}
      </p>
      <a href="#" className="inline-block text-primary font-bold mt-auto text-sm md:text-base transition-colors duration-300 group-hover:underline">
        Learn More &gt;
      </a>
    </div>
  );
};

export default ServiceCard;
