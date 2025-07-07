'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Particles from '@/components/Particles';

const AboutHero = () => {
  return (
    <section className="relative w-full text-center py-32 md:py-48 overflow-hidden">
      <Particles
        particleColors={['#63BB3F', '#076A65']}
        particleCount={50}
        particleSpread={50}
        speed={0.2}
        particleBaseSize={2}
        moveParticlesOnHover={true}
        alphaParticles={true}
      />
      <div className="absolute inset-0 bg-dark-navy/70" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-headline font-bold mb-6 text-white"
        >
          About <span className="text-primary">AFCO LLP</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10"
        >
          Pakistan’s most trusted Tax, Legal & Corporate Advisory firm — since 1998.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <Button asChild size="lg" className="btn-pulse-rounded">
            <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              Download Company Profile
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
