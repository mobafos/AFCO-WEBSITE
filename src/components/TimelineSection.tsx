
'use client';

import React, { useRef } from 'react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const milestones = [
  {
    year: '1998',
    title: 'A Legacy Begins',
    description: 'AFCO was founded by M. Farid Khan (Late), laying the groundwork for ethical legal and tax consultancy. The name "Asif Farid" combines his name with that of his elder son, symbolizing legacy and vision.',
    color: 'bg-primary', // Lime Green
  },
  {
    year: '2002',
    title: 'Strengthening the Foundation',
    description: 'Asif Fareed joined the firm, bringing strong multi-disciplinary qualifications and practical expertise. His addition fortified the firm’s professional foundation and future leadership.',
    color: 'bg-accent', // Teal Green
  },
  {
    year: '2004',
    title: 'Strategic Restructuring',
    description: 'AFCO was restructured as an Association of Persons (AOP) with three key partners. This marked the firm’s first formal transformation and strategic expansion.',
    color: 'bg-dark-navy border-2 border-primary/50', // Navy with border
  },
  {
    year: '2013',
    title: 'New Headquarters',
    description: 'AFCO relocated to a prominent office in G-8 Markaz, Islamabad. The move enhanced visibility and solidified the firm’s growing national presence.',
    color: 'bg-primary', // Lime Green
  },
  {
    year: '2019',
    title: 'Expanding Expertise',
    description: 'The firm launched training services in taxation, bookkeeping, and e-filing across Pakistan. AFCO empowered thousands of professionals and SMEs with compliance knowledge.',
    color: 'bg-accent', // Teal Green
  },
  {
    year: '2020',
    title: 'LLP Transformation',
    description: 'AFCO was registered as a Limited Liability Partnership (LLP) with SECP. New partners were formally added, marking a milestone in structure and governance.',
    color: 'bg-dark-navy border-2 border-primary/50', // Navy with border
  },
  {
    year: '2025',
    title: 'Leadership Today',
    description: 'Today, AFCO is one of Pakistan’s fastest-growing firms with 5000+ clients. It is recognized for excellence, innovation, and over 1000 successful cases.',
    color: 'bg-primary', // Lime Green
  },
];


const TimelineSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const containerWidth = scrollContainerRef.current.offsetWidth;
      const scrollAmount = direction === 'left' ? -containerWidth : containerWidth;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="journey" className="bg-dark-navy text-white py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="text-5xl md:text-6xl font-headline font-bold">
              <span className="text-primary">Our Journey </span>
              <span className="text-white">Through Time</span>
            </h2>
            <p className="text-gray-300 mt-4 text-lg max-w-2xl">
              Key milestones that have shaped our legacy of trust and excellence.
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
          className="flex overflow-x-auto snap-x snap-mandatory space-x-6 pb-8 hide-scrollbar scroll-smooth"
        >
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className={cn(
                'flex-shrink-0 w-[90vw] md:w-[350px] snap-center rounded-lg p-8 flex flex-col justify-between min-h-[300px] transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30',
                milestone.color
              )}
            >
              <div>
                <p className="text-7xl font-bold text-white/50 mb-4">{milestone.year}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                <p className="text-gray-200 leading-relaxed">{milestone.description}</p>
              </div>
            </div>
          ))}
          {/* Padding element to allow last item to snap to center */}
          <div className="flex-shrink-0 w-px" /> 
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
