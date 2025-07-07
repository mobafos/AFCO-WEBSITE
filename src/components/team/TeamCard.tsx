
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TeamCardProps {
  name: string;
  title: string;
  description: string;
  photoUrl: string;
  isLeadership?: boolean;
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const TeamCard: React.FC<TeamCardProps> = ({ name, title, description, photoUrl, isLeadership = false }) => {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group relative w-full h-full text-center bg-white/5 border border-primary/20 rounded-xl shadow-lg transition-all duration-300 hover:border-primary hover:shadow-primary/20 hover:shadow-2xl hover:-translate-y-2',
        isLeadership && 'md:col-span-2 lg:col-span-1' // Make leadership cards take more space on medium screens
      )}
    >
      <div className="p-6 flex flex-col items-center h-full">
        <div className="relative mb-4">
          <Image
            src={photoUrl}
            alt={`Photo of ${name}`}
            width={isLeadership ? 140 : 120}
            height={isLeadership ? 140 : 120}
            className="rounded-full object-cover border-4 border-white/10 shadow-xl filter grayscale transition-all duration-500 group-hover:grayscale-0"
            data-ai-hint="professional portrait"
          />
        </div>
        <h3 className="text-xl font-headline font-bold text-white">{name}</h3>
        <p className="text-primary font-semibold mb-3">{title}</p>
        <p className="text-gray-300 text-sm leading-relaxed flex-grow">{description}</p>
      </div>
    </motion.div>
  );
};

export const BackOfficeCard: React.FC<{ description: string, photoUrl: string }> = ({ description, photoUrl }) => {
    return (
        <div
            className="group relative w-full text-center bg-white/5 border border-accent/20 rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6 md:text-left"
        >
            <Image
                src={photoUrl}
                alt="AFCO Back Office Team"
                width={120}
                height={120}
                className="rounded-full object-cover border-4 border-white/10 shadow-xl flex-shrink-0"
                data-ai-hint="team group photo"
            />
            <div>
                 <h3 className="text-xl font-headline font-bold text-white">Our Back Office Team</h3>
                 <p className="text-accent font-semibold mb-3">Operational Staff</p>
                 <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
            </div>
        </div>
    );
};
