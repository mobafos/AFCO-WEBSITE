
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { teamData } from '@/lib/teamData';
import { cn } from '@/lib/utils';
import AnimatedSection from './AnimatedSection';

const PartnerRow = ({ partner, reverse = false }: { partner: any; reverse?: boolean }) => {
  const textVariants = {
    hidden: { opacity: 0, x: reverse ? 100 : -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, x: reverse ? -50 : 50 },
    visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } },
  };

  return (
    <AnimatedSection className="w-full">
      <div className={cn(
        "group relative grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-16 items-center p-4 transition-all duration-500 ease-in-out",
        "hover:scale-105 hover:z-10"
      )}>
        {/* Background Hover Effect */}
        <div className={cn(
            "absolute inset-0 rounded-2xl transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100",
            reverse ? "bg-gradient-to-l" : "bg-gradient-to-r",
            "from-lime-green/20 via-teal-green/20 to-lime-green/20"
        )}></div>

        {/* Image Column */}
        <motion.div
          variants={imageVariants}
          className={cn(
            "relative w-full h-[450px] md:h-[550px] z-10",
            "md:col-span-2",
            reverse ? "md:col-start-4" : ""
          )}
        >
          <div className="relative h-full w-full rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20 transition-all duration-300 group-hover:border-primary">
            <Image
              src={partner.photoUrl}
              alt={`Portrait of ${partner.name}`}
              fill
              className="object-cover"
              data-ai-hint="professional portrait"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/60 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div
          variants={textVariants}
          className={cn(
            "relative md:col-span-3 flex flex-col justify-center z-10",
            reverse ? "md:col-start-1 md:row-start-1" : ""
          )}
        >
          <h3 className="text-4xl lg:text-5xl font-headline font-bold text-white leading-tight">{partner.name}</h3>
          <p className="text-xl font-semibold text-primary mt-2 mb-6">{partner.title}</p>
          <p className="text-lg text-gray-300 leading-relaxed">
            {partner.description}
          </p>
        </motion.div>

        {/* Lightsaber Connector */}
        <div className={cn(
          "absolute top-1/2 -translate-y-1/2 h-0.5 w-1/4 bg-primary/70 blur-[2px] opacity-50 transition-all duration-500",
          "group-hover:w-1/2 group-hover:opacity-100 group-hover:blur-[3px] group-hover:h-1 group-hover:bg-primary group-hover:shadow-[0_0_15px_3px_hsl(var(--primary)/0.7)]",
          reverse ? "left-1/4" : "right-1/4",
          "hidden md:block" // Hide on mobile
        )}></div>
      </div>
    </AnimatedSection>
  );
};

const PartnersSection = () => {
  const partners = teamData.filter(m => m.category === 'leadership');
  const [founder, partner1, partner2, partner3] = partners;

  return (
    <section className="py-20 sm:py-28 bg-dark-navy/95 overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-5xl md:text-6xl font-headline font-bold">
              <span className="text-primary">Meet Our </span>
              <span className="text-accent">Partners</span>
            </h2>
            <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
              The driving force behind our firm's success and strategic vision.
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-20 md:space-y-16">
          {founder && <PartnerRow partner={founder} reverse={false} />}
          {partner1 && <PartnerRow partner={partner1} reverse={true} />}
          {partner2 && <PartnerRow partner={partner2} reverse={false} />}
          {partner3 && <PartnerRow partner={partner3} reverse={true} />}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
