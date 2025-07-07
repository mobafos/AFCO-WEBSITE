
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Button } from './ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Service } from '@/lib/servicesData';
import { Badge } from './ui/badge';

// Custom hook to detect when an element is visible on screen
const useIntersectionObserver = (
  ref: React.RefObject<HTMLElement>,
  options: IntersectionObserverInit
): boolean => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIntersecting(true);
        observer.disconnect(); // Disconnect after it's visible once for performance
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

interface TimelineCardProps {
    service: Service;
}

const TimelineCard: React.FC<TimelineCardProps> = ({ service }) => {
    const ref = useRef<HTMLDivElement>(null);
    const isVisible = useIntersectionObserver(ref, { threshold: 0.2 });

    return (
        <div id={service.id} ref={ref} className="relative mb-16 last:mb-0">
            {/* Dot on the timeline */}
            <div className={cn(
                "absolute -left-[39px] top-5 h-6 w-6 rounded-full bg-dark-navy border-4 border-primary transition-transform duration-500",
                isVisible ? "scale-100" : "scale-0"
            )}>
                 <div className={cn(
                    "h-full w-full rounded-full bg-primary transition-all duration-300",
                    isVisible && "animate-pulse"
                 )} />
            </div>
            
            <div className={cn(
                "transform transition-all duration-700 ease-out",
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            )}>
                <div className="p-6 bg-white/5 border border-primary/20 rounded-lg shadow-lg hover:shadow-primary/20 hover:border-primary transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
                        <div className="bg-primary/10 text-primary p-3 rounded-md border border-primary/20 flex-shrink-0">
                            <service.icon className="h-8 w-8" />
                        </div>
                        <div className="flex-grow">
                             <h3 className="text-2xl font-headline font-bold text-white">{service.title}</h3>
                             {service.subtitle && <Badge variant="outline" className="border-accent text-accent bg-accent/10 mt-1">{service.subtitle}</Badge>}
                        </div>
                    </div>
                    <p className="font-semibold text-accent mb-2">{service.tagline}</p>
                    <p className="text-gray-300 mb-4">{service.description}</p>
                    <Button asChild className="sh02">
                        <Link href={`/services/${service.id}`}>View Details</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default TimelineCard;
