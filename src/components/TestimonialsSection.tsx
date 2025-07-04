'use client';

import React from 'react';
import TestimonialCard from './TestimonialCard';

const testimonials = [
  {
    quote: 'Asif Farid & Company LLP is one of the best tax services providing company.',
    author: 'Raja Gul Zuhrab',
  },
  {
    quote: 'With over 8 years of experience with Asif Farid & Company LLP in tax management, they are providing the best services ever.',
    author: 'Sattar Sajid',
  },
  {
    quote: 'Asif Farid & Company LLP is one of the best tax services providing company. Tax filing always seems daunting but the staff here makes the whole process really smooth. Special thanks to Sadeem Abbasi for handling queries and technical issues in the most efficient way.',
    author: 'Serha Arshed',
  },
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
    quote: 'Alhamdolilah satisfied & Outstanding services.',
    author: 'Bilal Zaman',
  },
  {
    quote: 'We found Asif Farid & Co. as excellent in all issues of taxes.',
    author: 'Khaleel Ahmed Ch',
  },
  {
    quote: 'Very Professional and Cooperative Firm.',
    author: 'Syed Amjad Ali Shah',
  },
  {
    quote: 'I availed their services for one of my very complicated cases and they handled it very professionally. They are affordable and helpful. They gave me a big discount as well.',
    author: 'Faisal Jarral',
  },
  {
    quote: 'Asif Farid & Company is a highly experienced and expertly dedicated company. For the past five years, my business tax routines have been smooth and tension-free thanks to their work.',
    author: 'Awais',
  },
];


const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-dark-navy py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-5xl md:text-6xl font-headline font-bold mb-16">
            <span className="text-primary">Client </span>
            <span className="text-accent">Testimonials</span>
        </h2>
        <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index} 
              quote={testimonial.quote} 
              author={testimonial.author} 
              role={testimonial.role}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
