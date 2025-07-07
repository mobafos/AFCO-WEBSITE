'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Landmark, FileSignature, Rocket, Building2, Users, Handshake, University } from 'lucide-react'; 

const milestones = [
  { year: '1998', icon: Landmark, description: 'AFCO is founded by Muhammad Farid Khan (Late). Named after his eldest son Asif and himself, “Asif Farid & Company” was born. Rooted in ethics and service, AFCO set out to become a trusted partner in tax and consultancy.' },
  { year: '2002', icon: Users, description: 'Asif Fareed joins the firm as a partner. Bringing fresh energy and qualifications in finance, law, and compliance. His leadership marks the beginning of a generational transformation and forward vision.' },
  { year: '2004', icon: Handshake, description: 'Firm restructures into an Association of Persons (AOP). Led by Muhammad Farid Khan, Asif Fareed, and Atif Fareed. AFCO expands its services and formalizes a collaborative foundation for growth.' },
  { year: '2013', icon: Building2, description: 'AFCO relocates to its central office in G-8 Markaz, Islamabad. This strategic move boosts visibility and cements AFCO’s national identity. The firm now attracts major clients and recognition across Pakistan.' },
  { year: '2019', icon: University, description: 'AFCO launches nationwide training and capacity-building programs. Workshops on taxation, bookkeeping, and digital filing reach professionals and SMEs. Thousands gain financial literacy and compliance skills under AFCO’s expert guidance.' },
  { year: '2020', icon: FileSignature, description: 'AFCO is officially registered with SECP as a Limited Liability Partnership (LLP). The LLP includes Shazia Mushtaq, Atif Fareed, Asif Fareed, and the late Muhammad Farid Khan. This marks a pivotal legal evolution in AFCO’s journey and growth model.' },
  { year: '2025', icon: Rocket, description: 'AFCO becomes one of Pakistan’s fastest-growing consultancy firms. Trusted by 5000+ clients with over 1000 successful cases across sectors. Renowned for professionalism, innovation, and deep relationships built on quality and care.' },
];

const TimelineItem = ({ milestone, index }: { milestone: typeof milestones[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const Icon = milestone.icon;

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="relative pl-12 sm:pl-16" // Padding for the line and dot
    >
      {/* Dot on the timeline */}
      <div className="absolute left-0 top-1 flex items-center justify-center">
        <div className={cn(
          "absolute h-8 w-8 rounded-full bg-primary/20 transition-transform duration-500",
          isInView ? "scale-100" : "scale-0"
        )}>
           <div className={cn(
              "h-full w-full rounded-full bg-primary/20 transition-all duration-300",
              isInView && "animate-pulse"
           )} />
        </div>
        <div className={cn(
          "z-10 h-6 w-6 flex items-center justify-center rounded-full bg-dark-navy border-2 border-primary transition-transform duration-500",
          isInView ? "scale-100" : "scale-0"
        )}>
          <Icon className="h-3 w-3 text-primary" />
        </div>
      </div>
      
      {/* Content */}
      <div className="flex flex-col items-start">
        <span className="font-headline text-3xl font-extrabold text-primary">{milestone.year}</span>
        <p className="mt-2 text-base text-gray-300 leading-relaxed">
          {milestone.description}
        </p>
      </div>
    </motion.div>
  );
};


const HistoryTimeline = () => {
  return (
    <section className="bg-dark-navy py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">
            <span className="text-white">Our </span>
            <span className="text-primary">History</span>
          </h2>
          <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
            A journey of integrity, growth, and unwavering client commitment since 1998.
          </p>
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          {/* The vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-primary/30" />

          <div className="flex flex-col gap-12 sm:gap-16">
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
