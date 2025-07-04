'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

const allTestimonials = [
  {
    quote: 'Asif Farid & Co. LLP has been an invaluable partner to Ahmed Medical Complex, providing expert tax, legal, and corporate advisory services. Their team\'s dedication, professionalism, and timely delivery consistently exceed expectations. We highly recommend their services to any organization seeking high-quality, dependable guidance.',
    author: 'Faqir Hussain Sethi',
    role: 'Chairman, Ahmed Medical Complex',
  },
  {
    quote: 'As a startup, navigating the complexities of corporate and tax regulations can be daunting. AFCO has been an invaluable partner in our journey. Their expertise, proactive approach, and personalized service have been instrumental in our growth and compliance. We highly recommend AFCO to any business seeking reliable and knowledgeable advisors.',
    author: 'Sidra Ali Shah',
    role: 'Director & CEO, Get Books',
  },
  {
    quote: 'Asif Farid & Company LLP is one of the best tax services providing company. Tax filing always seems daunting but the staff here makes the whole process really smooth. Special thanks to Sadeem Abbasi for handling queries and technical issues in the most efficient way.',
    author: 'Serha Arshed',
    role: 'Client',
  },
  {
    quote: 'With over 8 years of experience with Asif Farid & Company LLP in tax management, they are providing the best services ever.',
    author: 'Sattar Sajid',
    role: 'Client',
  },
  {
    quote: 'Very Professional and Cooperative Firm.',
    author: 'Syed Amjad Ali Shah',
    role: 'Client',
  },
  {
    quote: 'Alhamdolilah satisfied & Outstanding services.',
    author: 'Bilal Zaman',
    role: 'Client',
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % allTestimonials.length);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, [handleNext, isPaused]);
  
  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === 0) return;
    const touchEndX = e.touches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    
    // Swipe left
    if (diff > 50) {
      handleNext();
      touchStartX.current = 0; // Reset after one swipe
    }
    
    // Swipe right
    if (diff < -50) {
      handlePrev();
      touchStartX.current = 0; // Reset after one swipe
    }
  };

  return (
    <section 
        id="testimonials" 
        className="relative bg-dark-navy text-white py-20 sm:py-28 overflow-hidden"
        style={{
            backgroundImage: `
                radial-gradient(circle at top left, hsl(var(--primary) / 0.1) 0%, transparent 30%),
                radial-gradient(circle at bottom right, hsl(var(--accent) / 0.1) 0%, transparent 30%)
            `
        }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-headline font-bold">
            <span className="text-primary">Trusted by </span>
            <span className="text-accent">Innovators</span>
          </h2>
          <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
            Hear what our clients have to say about their partnership with AFCO.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full h-[32rem] sm:h-[28rem] md:h-[26rem] [perspective:1000px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
        >
          {allTestimonials.map((testimonial, index) => {
            const offset = index - activeIndex;
            const isVisible = Math.abs(offset) <= 2; // Only render a few cards for performance
            
            return (
              <div
                key={index}
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 ease-in-out"
                style={{
                  transform: `
                    rotateY(${offset * -25}deg) 
                    translateX(${offset * 25}%) 
                    scale(${1 - Math.abs(offset) * 0.2})
                  `,
                  zIndex: allTestimonials.length - Math.abs(offset),
                  opacity: isVisible ? (Math.abs(offset) > 1 ? 0 : 1) : 0,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
              >
                <div className={cn(
                    'w-full h-full max-w-xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col',
                    'transition-all duration-300 border-2',
                    offset === 0 ? 'border-primary' : 'border-transparent'
                )}>
                    <Quote className="w-10 h-10 sm:w-12 sm:h-12 text-primary/20 shrink-0" />
                    <blockquote className="mt-4 font-body text-base md:text-lg text-gray-700 leading-relaxed flex-grow overflow-y-auto hide-scrollbar">
                        “{testimonial.quote}”
                    </blockquote>
                    <footer className="mt-6 text-right">
                        <p className="font-headline font-bold text-base md:text-lg text-foreground">{testimonial.author}</p>
                        {testimonial.role && <p className="font-body text-sm md:text-base text-muted-foreground italic">{testimonial.role}</p>}
                    </footer>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center items-center mt-12 gap-6">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrev}
            className="rounded-full h-14 w-14 bg-white/10 text-white border-white/20 hover:bg-white/20"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <div className="flex items-center gap-2">
            {allTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'h-3 w-3 rounded-full transition-all duration-300',
                  activeIndex === index ? 'w-8 bg-primary' : 'bg-white/40 hover:bg-white/60'
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            className="rounded-full h-14 w-14 bg-white/10 text-white border-white/20 hover:bg-white/20"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
