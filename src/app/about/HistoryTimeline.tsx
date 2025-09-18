
'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Landmark, FileSignature, Rocket, Building2, Users, Handshake, University } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const milestones = [
    { year: '1998', icon: Landmark, title: 'A Legacy is Born', description: 'AFCO is founded by Muhammad Farid Khan (Late). Named after his eldest son Asif and himself, “Asif Farid & Company” was born. Rooted in ethics and service, AFCO set out to become a trusted partner in tax and consultancy.' },
    { year: '2002', icon: Users, title: 'A New Generation', description: 'Asif Fareed joins the firm as a partner. Bringing fresh energy and qualifications in finance, law, and compliance. His leadership marks the beginning of a generational transformation and forward vision.' },
    { year: '2004', icon: Handshake, title: 'Strategic Growth', description: 'Firm restructures into an Association of Persons (AOP). Led by Muhammad Farid Khan, Asif Fareed, and Atif Fareed. AFCO expands its services and formalizes a collaborative foundation for growth.' },
    { year: '2013', icon: Building2, title: 'A New Home', description: 'AFCO relocates to its central office in G-8 Markaz, Islamabad. This strategic move boosts visibility and cements AFCO’s national identity. The firm now attracts major clients and recognition across Pakistan.' },
    { year: '2019', icon: University, title: 'Sharing Knowledge', description: 'AFCO launches nationwide training and capacity-building programs. Workshops on taxation, bookkeeping, and digital filing reach professionals and SMEs. Thousands gain financial literacy and compliance skills under AFCO’s expert guidance.' },
    { year: '2020', icon: FileSignature, title: 'Corporate Evolution', description: 'AFCO is officially registered with SECP as a Limited Liability Partnership (LLP). The LLP includes Shazia Mushtaq, Atif Fareed, Asif Fareed, and the late Muhammad Farid Khan. This marks a pivotal legal evolution in AFCO’s journey and growth model.' },
    { year: '2025', icon: Rocket, title: 'Leading the Future', description: 'AFCO becomes one of Pakistan’s fastest-growing consultancy firms. Trusted by 5000+ clients with over 1000 successful cases across sectors. Renowned for professionalism, innovation, and deep relationships built on quality and care.' },
];


const TimelineItem = ({ milestone, index }: { milestone: typeof milestones[0], index: number }) => {
  const Icon = milestone.icon;

  return (
    <div className="relative flex w-full justify-start pl-12 md:pl-0 md:justify-center">
      {/* Mobile-only Icon and line segment */}
      <div className="md:hidden absolute left-4 top-1/2 -translate-y-1/2 h-full w-px bg-primary/20" />
      <div className="md:hidden absolute left-[7px] top-1/2 -translate-y-1/2 z-10">
         <div className="h-8 w-8 rounded-full bg-dark-navy border-4 border-primary flex items-center justify-center">
            <Icon className="h-4 w-4 text-primary" />
         </div>
      </div>

      {/* Desktop-only connector and icon */}
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 h-0.5 w-1/2 bg-primary/20" style={{ right: index % 2 === 0 ? '50%' : 'auto', left: index % 2 !== 0 ? '50%' : 'auto' }} />
      <div className="hidden md:block absolute top-1/2 -translate-y-1/2 z-10">
           <div className="h-8 w-8 rounded-full bg-dark-navy border-4 border-primary flex items-center justify-center">
              <Icon className="h-4 w-4 text-primary" />
           </div>
      </div>

      {/* Content Block */}
      <div
          className={cn(
              "w-full md:w-[calc(50%-4rem)] p-4",
              index % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'
          )}
      >
          <p className="text-4xl md:text-6xl font-headline font-bold text-primary mb-3">{milestone.year}</p>
          <h3 className="text-xl font-bold text-accent mb-2">{milestone.title}</h3>
          <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
      </div>
    </div>
  );
};


const HistoryTimeline = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  
  return (
    <section className="bg-dark-navy py-20 sm:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection>
            <div className="text-center mb-16 sm:mb-24">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">
                <span className="text-white">Our </span>
                <span className="text-primary">History</span>
              </h2>
              <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                A journey of integrity, growth, and unwavering client commitment since 1998.
              </p>
            </div>
        </AnimatedSection>
        
        <div ref={targetRef} className="relative max-w-sm md:max-w-4xl mx-auto">
          {/* The animating vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-1 bg-primary/30 md:left-1/2 md:-translate-x-1/2 origin-top" />

          <div className="flex flex-col gap-16 md:gap-8">
            {milestones.map((milestone, index) => (
              <TimelineItem key={index} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
