
'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import AnimatedSection from '@/app/about/AnimatedSection';
import { teamData } from '@/lib/teamData';
import { Button } from '../ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PartnerRow = ({ partner, reverse = false }: { partner: any; reverse?: boolean }) => {
  const AnimatedSectionComponent = AnimatedSection || (({ children }) => <>{children}</>);
  return (
    <AnimatedSectionComponent className="w-full">
      <div className={cn(
        "group relative grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-16 items-center p-4 transition-all duration-500 ease-in-out",
        "hover:scale-105 hover:z-10"
      )}>
        {/* Background Hover Effect */}
        <div className={cn(
            "absolute inset-0 rounded-2xl transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100",
            reverse ? "bg-gradient-to-l" : "bg-gradient-to-r",
            "from-lime-green/20 via-teal-green/20 to-lime-green/20"
        )}></div>

        {/* Image Column */}
        <div
          className={cn(
            "relative w-full h-[450px] md:h-[550px] z-10",
            "md:col-span-2",
            reverse ? "md:col-start-4" : ""
          )}
        >
          <div className="relative h-full w-full rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20 transition-all duration-300 group-hover:border-primary">
            <Image
              src={partner.photoUrl}
              alt={`Portrait of ${partner.name}`}
              fill
              className="object-cover"
              data-ai-hint="professional portrait"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/60 via-transparent to-transparent" />
          </div>
        </div>

        {/* Text Column */}
        <div
          className={cn(
            "relative md:col-span-3 flex flex-col justify-center z-10",
            reverse ? "md:col-start-1 md:row-start-1" : ""
          )}
        >
          <h3 className="text-4xl lg:text-5xl font-headline font-bold text-white leading-tight">{partner.name}</h3>
          <p className="text-xl font-semibold text-primary mt-2 mb-6">{partner.title}</p>
          <p className="text-lg text-gray-300 leading-relaxed">
            {partner.description}
          </p>
        </div>

      </div>
    </AnimatedSectionComponent>
  );
};

const PartnersSection = ({ variant = 'default' }: { variant?: 'default' | 'compact' }) => {
  const partners = teamData.filter(m => m.category === 'leadership');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.children[0] as HTMLElement;
      if (card) {
        const cardWidth = card.offsetWidth;
        const gap = parseInt(window.getComputedStyle(scrollContainerRef.current).gap, 10) || 24; // 24px is space-x-6
        const scrollAmount = direction === 'left' ? -(cardWidth * 2 + gap) : (cardWidth * 2 + gap);
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.style.userSelect = 'none';
  };

  const handleMouseLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.style.removeProperty('user-select');
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
      scrollContainerRef.current.style.removeProperty('user-select');
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };
  
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };
  
  const handleTouchEnd = () => {
    setIsDragging(false);
  };
  
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };


  if (variant === 'compact') {
    return (
      <section className="py-20 sm:py-28 bg-dark-navy overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-6 md:mb-0">
              <h2 className="text-5xl md:text-6xl font-headline font-bold">
                <span className="text-primary">Meet Our </span>
                <span className="text-accent">Partners</span>
              </h2>
              <p className="text-gray-300 mt-4 text-xl max-w-3xl">
                The driving force behind our firm's success and strategic vision.
              </p>
            </div>
            <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 rounded-full h-12 w-12"
                  onClick={() => scroll('left')}
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 rounded-full h-12 w-12"
                  onClick={() => scroll('right')}
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
            </div>
          </div>
          
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleTouchMove}
            className="flex overflow-x-auto snap-x snap-mandatory space-x-6 pb-8 hide-scrollbar scroll-smooth cursor-grab"
          >
            {partners.map((partner) => (
              <div key={partner.name} className="flex-shrink-0 w-[90vw] md:w-[350px] snap-center">
                <div className="group relative bg-white/5 border border-primary/20 rounded-lg overflow-hidden shadow-lg hover:shadow-primary/20 hover:border-primary transition-all duration-300 hover:scale-105">
                    <div className="relative w-full h-[400px]">
                      <Image
                          src={partner.photoUrl}
                          alt={`Portrait of ${partner.name}`}
                          fill
                          className="object-cover"
                          data-ai-hint="professional portrait"
                          sizes="(max-width: 767px) 90vw, 350px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/80 to-transparent" />
                       <div className="absolute inset-0 bg-black/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h3 className="text-xl font-headline font-bold text-white">{partner.name}</h3>
                        <p className="text-base text-primary mb-2">{partner.title}</p>
                        <p className="text-sm text-gray-300">{partner.description}</p>
                      </div>
                    </div>
                     <div className="p-4 text-center transition-opacity duration-300 group-hover:opacity-0">
                        <h3 className="text-xl font-headline font-bold text-white">{partner.name}</h3>
                        <p className="text-base text-primary">{partner.title}</p>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default, full-description layout
  const [founder, partner1, partner2, partner3] = partners;
  const AnimatedSectionComponent = AnimatedSection || (({ children }) => <>{children}</>);
  return (
    <section className="py-20 sm:py-28 bg-dark-navy overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSectionComponent>
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-5xl md:text-6xl font-headline font-bold">
              <span className="text-primary">Meet Our </span>
              <span className="text-accent">Partners</span>
            </h2>
            <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
              The driving force behind our firm's success and strategic vision.
            </p>
          </div>
        </AnimatedSectionComponent>

        <div className="space-y-20 md:space-y-16">
          {founder && <PartnerRow partner={founder} reverse={false} />}
          {partner1 && <PartnerRow partner={partner1} reverse={true} />}
          {partner2 && <PartnerRow partner={partner2} reverse={false} />}
          {partner3 && <PartnerRow partner={partner3} reverse={true} />}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
