'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import AnimatedSection from './AnimatedSection';

const affiliations = [
  { name: 'Prime Advisory Network Ltd. (UK)', logo: 'https://i.ibb.co/cK1CqQpJ/1.png' },
  { name: 'RITBA', logo: 'https://i.ibb.co/GQCL0bP6/2.png' },
  { name: 'Islamabad Bar Council', logo: 'https://i.ibb.co/bR1gSbyH/3.png' },
  { name: 'IHCBA', logo: 'https://i.ibb.co/8LYgPNKq/4.png' },
  { name: 'Punjab Bar Council', logo: 'https://i.ibb.co/gMhnNhGt/5.png' },
  { name: 'SECP', logo: 'https://i.ibb.co/XZTLVCWR/6.png' },
  { name: 'RCCI', logo: 'https://i.ibb.co/ycsgkJQs/7.png' },
  { name: 'Rawalpindi Bar Association', logo: 'https://i.ibb.co/21f68kGR/8.png' },
];

const Affiliations = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>();

  const duplicatedLogos = [...affiliations, ...affiliations];

  const animateScroll = useCallback(() => {
    if (scrollerRef.current) {
      const scroller = scrollerRef.current;
      scroller.scrollLeft += 1; // Adjust speed here
      if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    }
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, []);

  const startScrolling = useCallback(() => {
    if (animationFrameId.current) return;
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, [animateScroll]);

  const stopScrolling = useCallback(() => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = undefined;
    }
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    startScrolling();
    scroller.addEventListener('mouseenter', stopScrolling);
    scroller.addEventListener('mouseleave', startScrolling);

    return () => {
      stopScrolling();
      if (scroller) {
        scroller.removeEventListener('mouseenter', stopScrolling);
        scroller.removeEventListener('mouseleave', startScrolling);
      }
    };
  }, [startScrolling, stopScrolling]);

  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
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
            className="relative w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
          >
            <div className="flex items-center gap-16">
              {duplicatedLogos.map((aff, index) => (
                <div key={`${aff.name}-${index}`} className="flex-shrink-0">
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
