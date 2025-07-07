
'use client';

import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { MapPin } from 'lucide-react';
import React from 'react';

const cities = [
  { name: 'Islamabad', top: '30%', left: '53%', programs: 'Tax Management Workshop' },
  { name: 'Rawalpindi', top: '32%', left: '54%', programs: 'E-Filing Training' },
  { name: 'Peshawar', top: '28%', left: '46%', programs: 'Corporate Compliance' },
  { name: 'Kohat', top: '32%', left: '45%', programs: 'SMEDA Collaboration' },
  { name: 'Karachi', top: '80%', left: '26%', programs: 'Taxation Seminars' },
  { name: 'Hyderabad', top: '75%', left: '32%', programs: 'NBDP Workshop' },
  { name: 'Nawabshah', top: '69%', left: '33%', programs: 'USAID Program' },
  { name: 'Wah', top: '31%', left: '51%', programs: 'Tax Training' },
  { name: 'Haripur', top: '29%', left: '50%', programs: 'Chamber of Commerce Training' },
  { name: 'Abbottabad', top: '27%', left: '52%', programs: 'Capacity Building' },
  { name: 'Swabi', top: '29%', left: '48%', programs: 'E-Filing Workshop' },
  { name: 'Attock', top: '32%', left: '49%', programs: 'Corporate Services Training' },
  { name: 'Muzaffarabad', top: '28%', left: '56%', programs: 'Leadership Training' },
];

interface InteractiveMapProps {
  className?: string;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ className }) => {
  return (
    <div className={cn("relative w-full max-w-4xl mx-auto aspect-[4/3] rounded-lg shadow-2xl shadow-primary/20", className)}>
      <Image
        src="https://i.postimg.cc/MKgB27G0/pakistan-map-dark.png"
        alt="Map of Pakistan showing cities where AFCO has conducted trainings"
        fill
        className="object-contain"
        data-ai-hint="Pakistan map"
      />
      <TooltipProvider>
        {cities.map((city, index) => (
          <Tooltip key={city.name} delayDuration={0}>
            <TooltipTrigger asChild>
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ top: city.top, left: city.left, animationDelay: `${index * 100}ms` }}
              >
                <MapPin className="h-8 w-8 text-primary transition-all duration-300 group-hover:text-accent group-hover:scale-125 drop-shadow-[0_0_5px_hsl(var(--primary))]" />
                <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse group-hover:animate-none" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-bold">{city.name}</p>
              <p className="text-xs">{city.programs}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
};

export default InteractiveMap;
