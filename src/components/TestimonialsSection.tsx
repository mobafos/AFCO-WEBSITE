'use client';

import React, { useState, useEffect, useMemo } from 'react';
import TestimonialCard from './TestimonialCard';
import { cn } from '@/lib/utils';

const allTestimonials = [
  {
    quote: 'Asif Farid & Co. LLP has been an invaluable partner to Ahmed Medical Complex, providing expert tax, legal, and corporate advisory services. Their team\'s dedication, professionalism, and timely delivery consistently exceed expectations. We highly recommend their services to any organization seeking high-quality, dependable guidance.',
    author: 'Faqir Hussain Sethi',
    role: 'Chairman, Ahmed Medical Complex',
    isPinned: true,
  },
  {
    quote: 'As a startup, navigating the complexities of corporate and tax regulations can be daunting. AFCO has been an invaluable partner in our journey. Their expertise, proactive approach, and personalized service have been instrumental in our growth and compliance. We highly recommend AFCO to any business seeking reliable and knowledgeable advisors.',
    author: 'Sidra Ali Shah',
    role: 'Director & CEO, Get Books',
    isPinned: true,
  },
  {
    quote: 'Asif Farid & Company LLP is one of the best tax services providing company.',
    author: 'Raja Gul Zuhrab',
    isPinned: false,
  },
  {
    quote: 'With over 8 years of experience with Asif Farid & Company LLP in tax management, they are providing the best services ever.',
    author: 'Sattar Sajid',
    isPinned: false,
  },
  {
    quote: 'Asif Farid & Company LLP is one of the best tax services providing company. Tax filing always seems daunting but the staff here makes the whole process really smooth. Special thanks to Sadeem Abbasi for handling queries and technical issues in the most efficient way.',
    author: 'Serha Arshed',
    isPinned: false,
  },
  {
    quote: 'Alhamdolilah satisfied & Outstanding services.',
    author: 'Bilal Zaman',
    isPinned: false,
  },
  {
    quote: 'We found Asif Farid & Co. as excellent in all issues of taxes.',
    author: 'Khaleel Ahmed Ch',
    isPinned: false,
  },
  {
    quote: 'Very Professional and Cooperative Firm.',
    author: 'Syed Amjad Ali Shah',
    isPinned: false,
  },
  {
    quote: 'I availed their services for one of my very complicated cases and they handled it very professionally. They are affordable and helpful. They gave me a big discount as well.',
    author: 'Faisal Jarral',
    isPinned: false,
  },
  {
    quote: 'Asif Farid & Company is a highly experienced and expertly dedicated company. For the past five years, my business tax routines have been smooth and tension-free thanks to their work.',
    author: 'Awais',
    isPinned: false,
  },
];

const TestimonialsSection = () => {
  const pinnedTestimonials = useMemo(() => allTestimonials.filter(t => t.isPinned), []);
  const dynamicTestimonials = useMemo(() => allTestimonials.filter(t => !t.isPinned), []);

  const [visibleDynamic, setVisibleDynamic] = useState<(typeof allTestimonials[0])[]>([]);
  const [fadingOutIndex, setFadingOutIndex] = useState<number | null>(null);

  useEffect(() => {
    const shuffled = [...dynamicTestimonials].sort(() => 0.5 - Math.random());
    setVisibleDynamic(shuffled.slice(0, 8));
  }, [dynamicTestimonials]);

  useEffect(() => {
    if (visibleDynamic.length === 0) return;

    const intervalId = setInterval(() => {
      const testimonialsToChooseFrom = dynamicTestimonials.filter(
        t => !visibleDynamic.some(vt => vt.quote === t.quote)
      );

      if (testimonialsToChooseFrom.length === 0) return;

      const indexToReplace = Math.floor(Math.random() * visibleDynamic.length);
      const newTestimonial = testimonialsToChooseFrom[
        Math.floor(Math.random() * testimonialsToChooseFrom.length)
      ];

      setFadingOutIndex(indexToReplace);

      setTimeout(() => {
        setVisibleDynamic(currentVisible => {
          const newVisible = [...currentVisible];
          newVisible[indexToReplace] = newTestimonial;
          return newVisible;
        });
        setFadingOutIndex(null);
      }, 500);

    }, 5000);

    return () => clearInterval(intervalId);
  }, [visibleDynamic, dynamicTestimonials]);

  const displayedTestimonials = [...pinnedTestimonials, ...visibleDynamic];

  return (
    <section id="testimonials" className="relative bg-dark-navy py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-5xl md:text-6xl font-headline font-bold mb-16">
          <span className="text-primary">Client </span>
          <span className="text-accent">Testimonials</span>
        </h2>
        <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
          {displayedTestimonials.map((testimonial, index) => {
            const isPinned = testimonial.isPinned;
            const dynamicIndex = isPinned ? -1 : visibleDynamic.findIndex(vt => vt.quote === testimonial.quote);

            return (
              <TestimonialCard
                key={`${testimonial.author}-${index}`}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                isFadingOut={!isPinned && fadingOutIndex === dynamicIndex}
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${Math.min(index * 100, 1000)}ms` }}
              />
            );
          })}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-navy to-transparent pointer-events-none" />
    </section>
  );
};

export default TestimonialsSection;
