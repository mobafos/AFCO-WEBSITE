'use client';

import React, { useRef } from 'react';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const milestones = [
  {
    year: '1993',
    title: 'The Vision Begins',
    description: 'Conceptual foundation of the firm is laid with a vision of legal transparency and service to businesses.',
    color: 'bg-accent', // Teal Green
  },
  {
    year: '1998',
    title: 'Founding Year',
    description: 'Established with a commitment to integrity and excellence in legal and tax advisory services.',
    color: 'bg-primary', // Lime Green
  },
  {
    year: '2004',
    title: 'Expansion Phase',
    description: 'Broadened services to include corporate advisory and compliance consulting.',
    color: 'bg-dark-navy border-2 border-primary/50', // Navy with border
  },
  {
    year: '2010',
    title: 'Team Growth',
    description: 'AFCO scales by onboarding a diverse team of tax consultants, legal experts, and corporate advisors.',
    color: 'bg-accent', // Teal Green
  },
  {
    year: '2014',
    title: 'Institutional Trust',
    description: 'Recognized by major public institutions and regulatory bodies; built lasting partnerships.',
    color: 'bg-primary', // Lime Green
  },
  {
    year: '2018',
    title: 'National Recognition',
    description: 'Crossed 2000+ clients; gained reputation as a top-tier legal and tax advisory firm in Pakistan.',
    color: 'bg-dark-navy border-2 border-primary/50', // Navy with border
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Adapted to modern challenges while maintaining our core values and client-first approach.',
    color: 'bg-accent', // Teal Green
  },
  {
    year: '2023',
    title: 'Strategic Realignment',
    description: 'Enhanced focus on internal systems, e-governance, and tech-assisted compliance strategies.',
    color: 'bg-primary', // Lime Green
  },
  {
    year: '2025',
    title: 'Future-Ready Leadership',
    description: 'AFCO stands as a trusted leader in tax, legal, and corporate advisory with 3000+ clients served.',
    color: 'bg-dark-navy border-2 border-primary/50', // Navy with border
  },
];


const TimelineSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -374 : 374; // card width (350) + gap (24)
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
              Key milestones that have shaped our legacy of trust and excellence since 1993.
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
                'flex-shrink-0 w-[350px] snap-center rounded-lg p-8 flex flex-col justify-between min-h-[300px] transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30',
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
