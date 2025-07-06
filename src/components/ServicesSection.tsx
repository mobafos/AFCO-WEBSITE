
'use client';

import React, { useState, useMemo } from 'react';
import TiltedCard from './TiltedCard';
import { Button } from './ui/button';
import Link from 'next/link';
import {
  BookOpen, Calculator, FileSignature, Lightbulb, Presentation, Receipt, Scale, ShieldCheck, Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Particles from './Particles';

const icons = {
  Receipt, Scale, Calculator, Users, Presentation, Lightbulb, BookOpen, ShieldCheck, FileSignature,
};

const services = [
  { title: 'Taxation Services', id: 'taxation-services', description: 'We provide end-to-end solutions in direct and indirect taxation, from planning to compliance and representation.', icon: 'Receipt', category: 'Tax', imageSrc: 'https://images.pexels.com/photos/6863176/pexels-photo-6863176.jpeg' },
  { title: 'Corporate & Legal Advisory', id: 'corporate-advisory', description: 'We handle company formation, SECP compliance, legal drafting, and corporate restructuring for all business types.', icon: 'Scale', category: 'Legal', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/5e4a527d-a347-42f3-a491-d4c91cd3e2ea/segments/2:4:1/Flux_Dev_Create_an_ultrarealistic_image_of_a_clean_modern_offi_1.jpg' },
  { title: 'Financial & Accounting', id: 'bookkeeping-accounting', description: 'We offer bookkeeping, reporting, financial planning, and control support to enable informed business decisions.', icon: 'Calculator', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/5ce4898a-f255-45b6-9082-58d437a5f56a/segments/2:4:1/Flux_Dev_Generate_an_ultrarealistic_image_of_a_highend_workspa_1.jpg', imageObjectPosition: 'left' },
  { title: 'HR & Organizational Consulting', id: 'human-resource-consultancy', description: 'We conduct HR audits, design policies, implement MIS, and support staff development to enhance workforce efficiency.', icon: 'Users', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/8e9a5c90-d461-4bb2-88ab-b7bfe9b30234/segments/2:4:1/Flux_Dev_Create_a_hyperrealistic_image_of_a_modern_meeting_tab_1.jpg' },
  { title: 'Capacity Building & Trainings', id: 'trainings-courses', description: 'We lead nationwide trainings on taxation, e-filing, compliance, and business growth with top institutions.', icon: 'Presentation', category: 'Corporate', imageSrc: 'https://cdn.leonardo.ai/users/be942946-f7ad-46b8-b00f-f8c6bf7010eb/generations/05df61d1-492f-4609-b556-217b3e2fe255/segments/2:4:1/Flux_Dev_Create_an_ultrarealistic_image_of_an_interactive_trai_1.jpg' },
];

const ServicesSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredServices = useMemo(() => {
    if (activeFilter === 'All') return services;
    return services.filter(service => service.category === activeFilter);
  }, [activeFilter]);

  const filters = ['All', 'Tax', 'Legal', 'Corporate'];

  return (
    <section 
      id="services" 
      className="relative bg-dark-navy py-20 sm:py-28 overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(ellipse at top, hsl(var(--primary) / 0.05), transparent 60%),
          radial-gradient(ellipse at bottom, hsl(var(--primary) / 0.05), transparent 60%),
          radial-gradient(ellipse at left, hsl(var(--primary) / 0.05), transparent 60%),
          radial-gradient(ellipse at right, hsl(var(--primary) / 0.05), transparent 60%)
        `,
      }}
    >
      <Particles
        particleColors={['#ffffff', '#ffffff']}
        particleCount={200}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={100}
        moveParticlesOnHover={true}
        alphaParticles={false}
        disableRotation={false}
      />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-headline font-bold">
            <span className="text-accent">Our </span>
            <span className="text-primary">Core Services</span>
          </h2>
          <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
            We provide a comprehensive range of professional services to meet the diverse needs of our clients across key business areas.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {filters.map(filter => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={activeFilter === filter ? 'default' : 'secondary'}
              className={cn(
                "rounded-full transition-all duration-300 sh02 hover:scale-110",
                activeFilter === filter 
                  ? 'hover:shadow-[0_0_15px_hsl(var(--primary)/0.4)]' 
                  : 'bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-[0_0_15px_hsl(var(--accent)/0.4)]'
              )}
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
               <Link key={service.title} href={`/services#${service.id}`} className="block">
                <TiltedCard
                    containerWidth="350px"
                    imageSrc={(service as any).imageSrc}
                    imageObjectPosition={(service as any).imageObjectPosition}
                    overlayContent={
                    <div className="flex flex-col items-center justify-center h-full">
                        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">{service.title}</h3>
                        <p className="mb-6 max-w-xs text-sm md:text-base text-white">
                        {service.description}
                        </p>
                        <span className="inline-block text-white font-bold mt-auto text-sm md:text-base transition-colors duration-300 hover:underline">
                        Learn More &gt;
                        </span>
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
              </Link>
             )
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
