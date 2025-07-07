
'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { CheckCircle2 } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  description: string;
  details: { title: string; description: string }[];
  animationDelay?: number;
}

const useIntersectionObserver = (
  ref: React.RefObject<HTMLElement>,
  options: IntersectionObserverInit
): boolean => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIntersecting(true);
        observer.unobserve(entry.target);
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

const ServiceCard: React.FC<ServiceCardProps> = ({ id, icon: Icon, title, subtitle, description, details, animationDelay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(cardRef, { threshold: 0.1 });

  return (
    <div
      id={id}
      ref={cardRef}
      className={cn(
        'transition-all duration-700 ease-out transform-gpu',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${animationDelay}ms` }}
    >
      <Card className="group bg-white/5 border border-primary/20 shadow-lg transition-all duration-300 hover:border-primary hover:shadow-primary/20 hover:shadow-2xl hover:-translate-y-2">
        <CardHeader className="flex flex-col sm:flex-row items-start gap-6">
          <div className="flex-shrink-0 bg-primary/10 text-primary p-4 rounded-lg border border-primary/20">
            <Icon className="h-10 w-10" />
          </div>
          <div className="flex-grow">
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-1">
                <h2 className="text-2xl font-headline font-bold text-white">{title}</h2>
                {subtitle && <Badge variant="outline" className="border-accent text-accent bg-accent/10 whitespace-nowrap">{subtitle}</Badge>}
            </div>
            <p className="mt-2 text-gray-300">{description}</p>
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b-0">
              <AccordionTrigger className="text-primary hover:no-underline rounded-md px-4 data-[state=open]:bg-primary/10">
                <span className="font-semibold">View Service Details</span>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <ul className="space-y-4">
                  {details.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-white">{item.title}</h4>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServiceCard;
