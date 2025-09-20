
'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';

// Dynamically import sections below the hero
const AboutHero = dynamic(() => import('./AboutHero'));
const WhoWeAre = dynamic(() => import('./WhoWeAre'));
const WhyChooseUs = dynamic(() => import('./WhyChooseUs'));
const HistoryTimeline = dynamic(() => import('./HistoryTimeline'));
const PartnersSection = dynamic(() => import('@/components/about/PartnersSection'));
const TeamSection = dynamic(() => import('@/components/TeamSection'));
const Achievements = dynamic(() => import('./Achievements'));
const Affiliations = dynamic(() => import('./Affiliations'));
const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'));
const VisualJourney = dynamic(() => import('./VisualJourney'));
const FoundersQuote = dynamic(() => import('./FoundersQuote'));
const ClientLogos = dynamic(() => import('@/components/ClientLogos'));
const Footer = dynamic(() => import('@/components/Footer'));


export default function AboutPage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        <AboutHero />
        <WhoWeAre />
        <WhyChooseUs />
        <HistoryTimeline />
        <PartnersSection variant="compact" />
        <TeamSection showDescriptions={true} />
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
