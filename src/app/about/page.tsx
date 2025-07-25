
'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';

// Dynamically import sections below the hero
const AboutHero = dynamic(() => import('@/components/about/AboutHero'));
const WhoWeAre = dynamic(() => import('@/components/about/WhoWeAre'));
const WhyChooseUs = dynamic(() => import('@/components/about/WhyChooseUs'));
const HistoryTimeline = dynamic(() => import('@/components/about/HistoryTimeline'));
const PartnersSection = dynamic(() => import('@/components/about/PartnersSection'));
const TeamSection = dynamic(() => import('@/components/TeamSection'));
const Achievements = dynamic(() => import('@/components/about/Achievements'));
const Affiliations = dynamic(() => import('@/components/about/Affiliations'));
const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'));
const VisualJourney = dynamic(() => import('@/components/about/VisualJourney'));
const FoundersQuote = dynamic(() => import('@/components/about/FoundersQuote'));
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
        <PartnersSection />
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
