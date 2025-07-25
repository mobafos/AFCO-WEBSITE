
'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';
import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { cn } from '@/lib/utils';

const affiliations = [
  { name: 'Prime Advisory Network Ltd. (UK)', logo: 'https://i.ibb.co/cK1CqQpJ/1.png' },
  { name: 'RITBA', logo: 'https://i.ibb.co/GQCL0bP6/2.png' },
  { name: 'Islamabad Bar Council', logo: 'https://i.ibb.co/bR1gSbyH/3.png' },
  { name: 'IHCBA', logo: 'https://i.ibb.co/8LYgPNKq/4.png' },
  { name: 'Punjab Bar Council', logo: 'https://i.ibb.co/gMhnNhGt/5.png' },
  { name: 'SECP', logo: 'https://i.ibb.co/XZTLVCWR/6.png' },
  { name: 'ICCI', logo: 'https://i.ibb.co/ycsgkJQs/7.png' },
  { name: 'Rawalpindi Bar Association', logo: 'https://i.ibb.co/21f68kGR/8.png' },
  { name: 'Collaborator 5', logo: 'https://i.ibb.co/GQ77rX1B/5.png' },
];

const Affiliations = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const duplicatedLogos = [...affiliations, ...affiliations];

  const startScrolling = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      if (scrollerRef.current && !isDragging) {
        const scroller = scrollerRef.current;
        if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
          scroller.scrollLeft = 0;
        } else {
          scroller.scrollLeft += 1;
        }
      }
    }, 25);
  }, [isDragging]);

  const stopScrolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    stopScrolling();
    setIsDragging(true);
    setStartX(e.pageX - scrollerRef.current.offsetLeft);
    setScrollLeft(scrollerRef.current.scrollLeft);
    scrollerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollerRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    startScrolling();
    scroller.addEventListener('mouseenter', stopScrolling);
    scroller.addEventListener('mouseleave', () => {
      if (!isDragging) startScrolling();
    });

    return () => {
      stopScrolling();
      if (scroller) {
        scroller.removeEventListener('mouseenter', stopScrolling);
        scroller.removeEventListener('mouseleave', () => {
          if (!isDragging) startScrolling();
        });
      }
    };
  }, [startScrolling, stopScrolling, isDragging]);

  return (
    <section className="py-12 sm:py-16 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-primary">Affiliations & </span>
              <span className="text-accent">Memberships</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
              Our network and credentials reflect our commitment to global standards and local expertise.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div 
            ref={scrollerRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={(e) => handleMouseDown(e as any)}
            onTouchMove={(e) => handleMouseMove(e as any)}
            onTouchEnd={handleMouseUp}
            className={cn(
              "relative w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
              "cursor-grab select-none"
            )}
          >
            <div className="flex items-center gap-4">
              {duplicatedLogos.map((aff, index) => (
                <div key={`${aff.name}-${index}`} className="flex-shrink-0 pointer-events-none">
                  <Image 
                    src={aff.logo} 
                    alt={`${aff.name} Logo`} 
                    width={250} 
                    height={250} 
                    className="object-contain filter grayscale hover:grayscale-0 contrast-125 hover:contrast-100 transition-all duration-300" 
                    data-ai-hint="logo company" 
                  />
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Affiliations;
