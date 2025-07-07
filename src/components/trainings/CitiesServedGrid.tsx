'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const cities = [
  'Rawalpindi', 'Islamabad', 'Peshawar', 'Kohat', 'Swabi', 'Attock',
  'Karachi', 'Hyderabad', 'Nawab Shah', 'Wah', 'Haripur', 'Abbottabad',
  'Muzaffarabad', 'Quetta'
];

const FADE_UP_VARIANT = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const CitiesServedGrid = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={FADE_UP_VARIANT}
        >
          <h2 className="text-4xl md:text-5xl font-headline font-bold">
            <span className="text-primary">Nationwide Reach – </span>
            <span className="text-accent">Cities We’ve Served</span>
          </h2>
          <p className="text-lg text-gray-300 mt-4 max-w-3xl mx-auto">
            From Islamabad to Karachi – Trusted by professionals across Pakistan.
          </p>
        </motion.div>
        <TooltipProvider>
          <div className="flex flex-wrap justify-center gap-6">
            {cities.map((city, index) => (
              <motion.div
                key={city}
                className="flex-grow-0 flex-shrink-0 w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={FADE_UP_VARIANT}
                transition={{ delay: 0.05 * index }}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Card className="group w-full h-full bg-white/5 border border-white/10 text-center transition-all duration-300 hover:!border-primary hover:bg-primary/10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                      <CardContent className="p-6">
                        <MapPin className="h-10 w-10 mx-auto text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
                        <h3 className="text-xl font-bold text-white">{city}</h3>
                        <p className="text-sm text-gray-400">Training Delivered</p>
                      </CardContent>
                    </Card>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Hosted training on e-filing and compliance.</p>
                  </TooltipContent>
                </Tooltip>
              </motion.div>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </section>
  );
};

export default CitiesServedGrid;
