'use client';

import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { motion } from 'framer-motion';

const progressData = [
  { label: 'Client Satisfaction Rate', value: 98, color: 'bg-[#84cc16]' },
  { label: 'Client Retention Rate', value: 97, color: 'bg-[#14b8a6]' },
  { label: 'On-Time Delivery Rate', value: 98, color: 'bg-[#84cc16]' },
];


const WhoWeAre = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">
                <span className="text-accent">Who </span>
                <span className="text-primary">We Are</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Established in 1998, Asif Farid & Company LLP (AFCO) has evolved into one of Pakistan's premier advisory firms. Our core mission is to empower businesses and professionals through expert, ethical, and forward-thinking solutions. We are built on a foundation of{' '}
                <strong className="text-primary">integrity, strategic insight, and an unwavering commitment</strong> to our clients' success.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With over <strong className="text-primary">5000+ satisfied clients</strong>, we navigate complex legal, tax, and corporate challenges with unparalleled clarity and precision, solidifying our reputation as trusted advisors nationwide.
              </p>

              {/* Progress Bars Section */}
              <div className="pt-6 space-y-6">
                {progressData.map((item, index) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-base font-semibold text-white">{item.label}</span>
                      <span className="text-sm font-medium text-primary">{item.value}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2.5 sm:h-3">
                      <motion.div
                        className={`h-full rounded-full ${item.color}`}
                        initial={{ width: '0%' }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 1.5, delay: 0.2 + index * 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src="https://plus.unsplash.com/premium_photo-1661497675847-2075003562fd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="AFCO team working in a modern office"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                data-ai-hint="office meeting"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/50 to-transparent" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default WhoWeAre;
