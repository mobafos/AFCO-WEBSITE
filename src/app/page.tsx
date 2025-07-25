
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import StatItem from '@/components/StatItem';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import SideInfoPanel from '@/components/SideInfoPanel';
import AnimatedHeadline from '@/components/AnimatedHeadline';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import Image from 'next/image';

// Lazy-load components that are below the fold
const ClientLogos = dynamic(() => import('@/components/ClientLogos'));
const ServicesSection = dynamic(() => import('@/components/ServicesSection'));
const TimelineSection = dynamic(() => import('@/components/TimelineSection'));
const AboutSection = dynamic(() => import('@/components/AboutSection'));
const PartnersSection = dynamic(() => import('@/components/about/PartnersSection'));
const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'));
const TeamSection = dynamic(() => import('@/components/TeamSection'));
const RollingGallery = dynamic(() => import('@/components/RollingGallery'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        <section className="relative flex flex-col overflow-hidden">
          <SideInfoPanel />
          <div aria-hidden="true" className="absolute inset-0">
            <video
              src="https://videos.pexels.com/video-files/16555148/16555148-uhd_2560_1440_50fps.mp4"
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.pexels.com/videos/16555148/pexels-photo-16555148.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  radial-gradient(circle at top left, hsl(var(--primary) / 0.2), transparent 40%),
                  radial-gradient(circle at top right, hsl(var(--primary) / 0.2), transparent 40%),
                  radial-gradient(circle at bottom left, hsl(var(--primary) / 0.2), transparent 40%),
                  radial-gradient(circle at bottom right, hsl(var(--primary) / 0.2), transparent 40%)
                `,
              }}
            />
          </div>

          {/* Main Content */}
          <div className="relative w-full p-6 sm:p-12 lg:px-16 lg:pb-20 pt-36 lg:pt-40 flex flex-col justify-center items-center">
            <div className="max-w-5xl mx-auto text-center">
              {/* Top Label / Slogan */}
              <p className="font-body uppercase text-primary font-light tracking-widest text-base md:text-lg mb-8 md:mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                SINCE 1998
              </p>

              {/* Main Headline */}
              <AnimatedHeadline text="Pakistan’s Most Trusted Corporate | Tax & Legal Advisors" />

              {/* Supporting Paragraph */}
              <p className="font-body text-gray-200 text-base md:text-lg lg:text-xl max-w-4xl mx-auto mb-8 md:mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.8s' }}>
                Empowering professionals and businesses with expert corporate, tax, and legal services to ensure compliance, reduce risk, and accelerate growth.
              </p>

              {/* CTA Buttons Row */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12 justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '2.0s' }}>
                <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-dark-navy hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg w-full sm:w-auto transition-colors">
                  <Link href="/services">
                    <span className="inline-block transition-transform duration-300 group-hover:scale-110">Our Services</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="sh02 bg-[#256a7b] text-white hover:bg-[#256a7b]/90 font-bold text-lg py-4 px-8 rounded-md w-full sm:w-auto transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_5px_#256a7b66]"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>

              {/* Statistics Section */}
              <div className="w-full max-w-4xl mx-auto p-6 sm:p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
                <div className="flex flex-col space-y-8 sm:flex-row sm:space-y-0 justify-around items-center">
                  <StatItem value={1000} suffix="+" label="SUCCESSFUL CASES" />
                  <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
                  <StatItem value={5000} suffix="+" label="SATISFIED CLIENTS" />
                   <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
                  <StatItem value={25} suffix="+" label="YEARS OF TRUST" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full pb-12 lg:pb-16">
            <ClientLogos />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-navy to-transparent pointer-events-none" />
        </section>
        <ServicesSection />
        <TimelineSection />
        <AboutSection />
        <TestimonialsSection />
        <PartnersSection />
        <TeamSection showDescriptions={false} />
        <RollingGallery autoplay={true} pauseOnHover={true} />
        <Footer />
      </main>
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
