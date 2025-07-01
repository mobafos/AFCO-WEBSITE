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
  { title: 'Corporate & Legal Advisory', description: 'We handle company formation, SECP compliance, legal drafting, and corporate restructuring for all business types.', icon: 'Scale', category: 'Legal', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/5e4a527d-a347-42f3-a491-d4c91cd3e2ea/segments/2:4:1/Flux_Dev_Create_an_ultrarealistic_image_of_a_clean_modern_offi_1.jpg' },
  { title: 'Financial & Accounting', description: 'We offer bookkeeping, reporting, financial planning, and control support to enable informed business decisions.', icon: 'Calculator', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/5ce4898a-f255-45b6-9082-58d437a5f56a/segments/2:4:1/Flux_Dev_Generate_an_ultrarealistic_image_of_a_highend_workspa_1.jpg', imageObjectPosition: 'left' },
  { title: 'HR & Organizational Consulting', description: 'We conduct HR audits, design policies, implement MIS, and support staff development to enhance workforce efficiency.', icon: 'Users', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/8e9a5c90-d461-4bb2-88ab-b7bfe9b30234/segments/2:4:1/Flux_Dev_Create_a_hyperrealistic_image_of_a_modern_meeting_tab_1.jpg' },
  { title: 'Capacity Building & Trainings', description: 'We lead nationwide trainings on taxation, e-filing, compliance, and business growth with top institutions.', icon: 'Presentation', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/05df61d1-492f-4609-b556-217b3e2fe255/segments/2:4:1/Flux_Dev_Create_an_ultrarealistic_image_of_an_interactive_trai_1.jpg' },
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
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 [perspective:1000px]">
          {filteredServices.map((service) => {
             const Icon = icons[service.icon as keyof typeof icons];
             return (
                <TiltedCard
                    key={service.title}
                    containerWidth="350px"
                    imageSrc={(service as any).imageSrc}
                    imageObjectPosition={(service as any).imageObjectPosition}
                    overlayContent={
                    <div className="flex flex-col items-center justify-center h-full">
                        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">{service.title}</h3>
                        <p className="mb-6 max-w-xs text-sm md:text-base text-white">
                        {service.description}
                        </p>
                        <a href="#" className="inline-block text-white font-bold mt-auto text-sm md:text-base transition-colors duration-300 hover:underline">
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
