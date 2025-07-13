
'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { teamData } from '@/lib/teamData';
import { TeamCard } from '@/components/team/TeamCard';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Footer = dynamic(() => import('@/components/Footer'));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function TeamPage() {
  const leadership = teamData.filter(m => m.category === 'leadership');
  const coreTeam = teamData.filter(m => m.category === 'core');

  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main className="flex flex-col">
        {/* Hero Section */}
        <motion.section 
          className="relative text-center py-24 md:py-32 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute inset-0 z-0 bg-dark-navy">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(ellipse at 15% 25%, hsl(var(--primary) / 0.1), transparent 70%),
                  radial-gradient(ellipse at 85% 75%, hsl(var(--accent) / 0.1), transparent 70%)
                `
              }}
            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.h1 
              className="text-5xl md:text-7xl font-headline font-bold text-white mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            >
              Meet Our Team
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
            >
              The people behind Pakistan’s trusted tax, legal, and corporate consultancy firm.
            </motion.p>
          </div>
        </motion.section>

        <div className="container mx-auto px-4 py-20 sm:py-28 space-y-20">
          {/* Leadership Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Leadership</h2>
              <p className="text-lg text-gray-400 mt-2">The architects of our success and guardians of our legacy.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
              {leadership.map(member => (
                <TeamCard 
                  key={member.name}
                  isLeadership={true}
                  {...member} 
                />
              ))}
            </div>
          </motion.div>

          <Separator className="bg-primary/20" />

          {/* Core Team Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-accent">Our Core Team</h2>
              <p className="text-lg text-gray-400 mt-2">Dedicated professionals driving our firm forward.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {coreTeam.map(member => (
                <TeamCard 
                  key={member.name}
                  {...member} 
                />
              ))}
            </div>
          </motion.div>

        </div>
        
        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
                    Ready to Work With the Best?
                 </h2>
                 <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                    Our team is ready to provide the expert guidance your business deserves. Let's build a successful future together.
                 </p>
                 <Button asChild size="lg" className="sh02 bg-primary text-primary-foreground hover:bg-accent font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                    <Link href="/contact">Schedule a Consultation</Link>
                 </Button>
            </div>
        </section>

        <Footer />
      </main>
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
