'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

const milestones = [
  { year: '1998', title: 'A Legacy Begins', description: 'AFCO was founded by M. Farid Khan (Late), laying the groundwork for ethical legal and tax consultancy.' },
  { year: '2002', title: 'Strengthening the Foundation', description: 'Asif Fareed joins, bringing strong multi-disciplinary qualifications and fortifying the firm’s professional foundation.' },
  { year: '2004', title: 'Strategic Restructuring', description: 'AFCO was restructured as an Association of Persons (AOP), marking its first formal transformation and strategic expansion.' },
  { year: '2013', title: 'New Headquarters', description: 'Relocated to a prominent office in G-8 Markaz, Islamabad, enhancing visibility and solidifying our growing national presence.' },
  { year: '2019', title: 'Expanding Expertise', description: 'Launched nationwide training services in taxation, bookkeeping, and e-filing, empowering thousands of professionals.' },
  { year: '2020', title: 'LLP Transformation', description: 'Registered as a Limited Liability Partnership (LLP) with SECP, marking a milestone in structure and governance.' },
  { year: '2025', title: 'Leadership Today', description: 'Recognized as one of Pakistan’s fastest-growing firms with 5000+ clients and over 1000 successful cases nationwide.' },
];

const TimelineItem = ({ milestone, isLeft }: { milestone: typeof milestones[0], isLeft: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const variants = {
    hidden: { opacity: 0, x: isLeft ? -100 : 100 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-8 flex justify-between items-center w-full"
    >
      <div className={cn("order-1 w-5/12", { 'lg:order-1': isLeft, 'lg:order-3': !isLeft })} />
      <div className="z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full">
        <h1 className="mx-auto font-semibold text-lg text-white">{milestone.year}</h1>
      </div>
      <div className={cn("order-1 bg-white/5 rounded-lg shadow-xl w-5/12 px-6 py-4", { 'lg:order-3': isLeft, 'lg:order-1': !isLeft })}>
        <h3 className="mb-3 font-bold text-accent text-xl">{milestone.title}</h3>
        <p className="text-sm leading-snug tracking-wide text-gray-300 text-opacity-100">{milestone.description}</p>
      </div>
    </motion.div>
  );
};

const HistoryTimeline = () => {
  return (
    <section className="bg-dark-navy py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">
            <span className="text-white">Our </span>
            <span className="text-primary">History</span>
          </h2>
          <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
            A journey of integrity, growth, and unwavering client commitment since 1998.
          </p>
        </div>
        <div className="relative wrap overflow-hidden p-10 h-full">
          <div className="absolute border-opacity-20 border-primary h-full border" style={{ left: '50%' }}></div>
          {milestones.map((milestone, index) => (
            <TimelineItem key={index} milestone={milestone} isLeft={index % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HistoryTimeline;
