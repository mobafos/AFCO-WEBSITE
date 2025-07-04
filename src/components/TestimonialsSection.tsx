'use client';

import React from 'react';
import Masonry from './Masonry';

const masonryItems = [
    {
      id: "1",
      img: "https://placehold.co/600x900.png",
      url: "#",
      height: 900,
      hint: "office building",
    },
    {
      id: "2",
      img: "https://placehold.co/600x750.png",
      url: "#",
      height: 750,
      hint: "meeting room",
    },
    {
      id: "3",
      img: "https://placehold.co/600x800.png",
      url: "#",
      height: 800,
      hint: "law books",
    },
    {
      id: "4",
      img: "https://placehold.co/600x600.png",
      url: "#",
      height: 600,
      hint: "handshake business",
    },
    {
      id: "5",
      img: "https://placehold.co/600x1000.png",
      url: "#",
      height: 1000,
      hint: "courtroom gavel",
    },
    {
      id: "6",
      img: "https://placehold.co/600x850.png",
      url: "#",
      height: 850,
      hint: "modern office",
    },
    {
      id: "7",
      img: "https://placehold.co/600x700.png",
      url: "#",
      height: 700,
      hint: "corporate city",
    },
    {
      id: "8",
      img: "https://placehold.co/600x950.png",
      url: "#",
      height: 950,
      hint: "legal documents",
    },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-background py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-4xl md:text-5xl font-headline font-bold text-primary mb-12">
          Client Testimonials
        </h3>
        <Masonry
          items={masonryItems}
          scaleOnHover={true}
          blurToFocus={true}
          colorShiftOnHover={true}
          hoverScale={1.05}
        />
      </div>
    </section>
  );
};

export default TestimonialsSection;
