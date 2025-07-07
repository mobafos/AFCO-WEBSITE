
'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import TestimonialsSection from '@/components/TestimonialsSection';
import ClientLogos from '@/components/ClientLogos';

// New About Page Components
import AboutHero from '@/components/about/AboutHero';
import WhoWeAre from '@/components/about/WhoWeAre';
import HistoryTimeline from '@/components/about/HistoryTimeline';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import Achievements from '@/components/about/Achievements';
import Affiliations from '@/components/about/Affiliations';
import VisualJourney from '@/components/about/VisualJourney';
import FoundersQuote from '@/components/about/FoundersQuote';

// Imports for the new team section
import { motion } from 'framer-motion';
import { teamData } from '@/lib/teamData';
import { TeamCard } from '@/components/team/TeamCard';
import { Separator } from '@/components/ui/separator';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function AboutPage() {
  const leadership = teamData.filter(m => m.category === 'leadership');
  const coreTeam = teamData.filter(m => m.category === 'core');

  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        <AboutHero />
        <WhoWeAre />
        <WhyChooseUs />
        <HistoryTimeline />

        {/* --- Start of Copied Team Section --- */}
        <section id="team" className="py-20 sm:py-28 bg-dark-navy">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-headline font-bold">
                        <span className="text-primary">Meet Our </span>
                        <span className="text-accent">Team</span>
                    </h2>
                    <p className="text-lg text-gray-400 mt-2 max-w-2xl mx-auto">The architects of our success and the guardians of our legacy.</p>
                </div>

                <div className="space-y-20">
                    {/* Leadership Section */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <div className="text-center mb-12">
                            <h3 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Leadership</h3>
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
                            <h3 className="text-3xl md:text-4xl font-headline font-bold text-accent">Our Core Team</h3>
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
            </div>
        </section>
        {/* --- End of Copied Team Section --- */}
        
        <Achievements />
        <Affiliations />
        <TestimonialsSection />
        <VisualJourney />
        <FoundersQuote />
        <div className="py-20">
          <ClientLogos />
        </div>
        <Footer />
      </main>
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
