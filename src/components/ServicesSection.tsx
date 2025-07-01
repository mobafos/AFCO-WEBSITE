'use client';

import React, { useState, useMemo } from 'react';
import TiltedCard from './TiltedCard';
import { Button } from './ui/button';
import Link from 'next/link';
import {
  BookOpen, Calculator, FileSignature, Lightbulb, Presentation, Receipt, Scale, ShieldCheck, Users
} from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = {
  Receipt, Scale, Calculator, Users, Presentation, Lightbulb, BookOpen, ShieldCheck, FileSignature,
};

const services = [
  { title: 'Taxation Services', description: 'We provide end-to-end solutions in direct and indirect taxation, from planning to compliance and representation.', icon: 'Receipt', category: 'Tax', imageSrc: 'https://images.pexels.com/photos/6863176/pexels-photo-6863176.jpeg' },
  { title: 'Corporate & Legal Advisory', description: 'Expert guidance on corporate law, governance, and complex legal challenges.', icon: 'Scale', category: 'Legal' },
  { title: 'Financial & Accounting', description: 'Reliable financial services to support your business\'s stability and growth.', icon: 'Calculator', category: 'Corporate' },
  { title: 'HR & Organizational Consulting', description: 'Strategic HR support to build effective teams and optimize workplace performance.', icon: 'Users', category: 'Corporate' },
  { title: 'Capacity Building & Trainings', description: 'Customized training programs to enhance skills and drive professional development.', icon: 'Presentation', category: 'Corporate' },
  { title: 'Business Strategy & Support', description: 'Actionable strategies and support to navigate markets and achieve goals.', icon: 'Lightbulb', category: 'Corporate' },
  { title: 'Bookkeeping & Reporting', description: 'Accurate bookkeeping and timely financial reporting for clear business insights.', icon: 'BookOpen', category: 'Tax' },
  { title: 'SECP Advisory & Compliance', description: 'Navigating SECP regulations with expert advisory and compliance services.', icon: 'ShieldCheck', category: 'Legal' },
  { title: 'Legal Documentation', description: 'Precise and reliable legal documentation and representation services.', icon: 'FileSignature', category: 'Legal' },
];

const ServicesSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredServices = useMemo(() => {
    if (activeFilter === 'All') return services;
    return services.filter(service => service.category === activeFilter);
  }, [activeFilter]);

  const filters = ['All', 'Tax', 'Legal', 'Corporate'];

  return (
    <section id="services" className="bg-secondary py-20 sm:py-28 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none" aria-hidden="true">
        <svg width="100%" height="100%" className="text-foreground">
            <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                <circle id="pattern-circle" cx="20" cy="20" r="1.5" fill="currentColor"></circle>
            </pattern>
            <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">Our Core Services</h2>
          <p className="text-muted-foreground mt-4 text-lg max-w-3xl mx-auto">
            We provide a comprehensive range of professional services to meet the diverse needs of our clients across key business areas.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {filters.map(filter => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={activeFilter === filter ? 'default' : 'outline'}
              className="rounded-full transition-all duration-300"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 [perspective:1000px]">
          {filteredServices.map((service) => {
             const Icon = icons[service.icon as keyof typeof icons];
             return (
                <TiltedCard
                    key={service.title}
                    imageSrc={(service as any).imageSrc}
                    overlayContent={
                    <div className="flex flex-col items-center justify-center h-full">
                        <h3 className="text-xl md:text-2xl font-bold mb-3 text-primary-foreground">{service.title}</h3>
                        <p className="mb-6 max-w-xs text-sm md:text-base text-primary-foreground">
                        {service.description}
                        </p>
                        <a href="#" className="inline-block text-primary-foreground font-bold mt-auto text-sm md:text-base transition-colors duration-300 hover:underline">
                        Learn More &gt;
                        </a>
                    </div>
                    }
                >
                    {Icon && (
                      <div className={cn(
                        'rounded-full p-6 transition-colors duration-300',
                        (service as any).imageSrc ? 'bg-black/20 backdrop-blur-sm' : 'bg-muted'
                      )}>
                        <Icon className={cn(
                          'w-16 h-16 transition-colors duration-300',
                          (service as any).imageSrc ? 'text-white' : 'text-primary'
                        )} />
                      </div>
                    )}
                </TiltedCard>
             )
          })}
        </div>

        {/* View All Services Button */}
        <div className="text-center mt-16">
          <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-white hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
             <Link href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <span className="inline-block transition-transform duration-300 group-hover:scale-110">Download Company Profile</span>
             </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
