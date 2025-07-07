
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
import FoundingPartners from '@/components/about/FoundingPartners';
import WhyChooseUs from '@/components/about/WhyChooseUs';
import Achievements from '@/components/about/Achievements';
import Affiliations from '@/components/about/Affiliations';
import VisualJourney from '@/components/about/VisualJourney';
import FoundersQuote from '@/components/about/FoundersQuote';

export default function AboutPage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        <AboutHero />
        <WhoWeAre />
        <WhyChooseUs />
        <HistoryTimeline />
        <FoundingPartners />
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
