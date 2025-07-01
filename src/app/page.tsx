import Navbar from '@/components/Navbar';
import StatItem from '@/components/StatItem';
import { Button } from '@/components/ui/button';
import ServiceCard from '@/components/ServiceCard';
import ClientLogos from '@/components/ClientLogos';
import Link from 'next/link';
import SideInfoPanel from '@/components/SideInfoPanel';
import AnimatedHeadline from '@/components/AnimatedHeadline';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';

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
          <div className="relative w-full p-6 sm:p-12 lg:pt-32 lg:pb-20 lg:px-16 flex flex-col justify-center items-center">
            <div className="max-w-5xl mx-auto text-center">
              {/* Top Label / Slogan */}
              <p className="font-body uppercase text-primary font-light tracking-widest text-base md:text-lg mb-8 md:mb-10 pt-36 lg:pt-0 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                SINCE 1998
              </p>

              {/* Main Headline */}
              <AnimatedHeadline text="Pakistan’s Most Trusted Legal | Tax & Corporate Advisors" />

              {/* Supporting Paragraph */}
              <p className="font-body text-gray-200 text-base md:text-lg lg:text-xl max-w-4xl mx-auto mb-8 md:mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.8s' }}>
                Empowering professionals and businesses with expert legal, tax, and corporate services to ensure compliance, reduce risk, and accelerate growth.
              </p>

              {/* CTA Buttons Row */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12 justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '2.0s' }}>
                <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-white hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg w-full sm:w-auto transition-colors">
                  <Link href="#services">
                    <span className="inline-block transition-transform duration-300 group-hover:scale-110">Our Services</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="sh02 bg-[#256a7b] text-white hover:bg-[#256a7b]/90 font-bold text-lg py-4 px-8 rounded-md w-full sm:w-auto transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_5px_#256a7b66]"
                >
                  <Link href="#contact">Contact Us</Link>
                </Button>
              </div>

              {/* Statistics Section */}
              <div className="w-full max-w-4xl mx-auto p-6 sm:p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
                <div className="flex flex-col space-y-8 sm:flex-row sm:space-y-0 justify-around items-center">
                  <StatItem value={500} suffix="+" label="SUCCESSFUL CASES" />
                  <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
                  <StatItem value={3000} suffix="+" label="SATISFIED CLIENTS" />
                   <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
                  <StatItem value={25} suffix="+" label="YEARS OF TRUST" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full pb-12 lg:pb-16">
            <ClientLogos />
          </div>
        </section>

        <section id="services" className="bg-secondary py-20 sm:py-28">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              <ServiceCard
                icon="Settings"
                number="01"
                title="Professional Services"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
                animationDelay={0}
              />
              <ServiceCard
                icon="Award"
                number="02"
                title="Top Legal Experts"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
                animationDelay={200}
              />
              <ServiceCard
                icon="TrendingUp"
                number="03"
                title="Competitive Pricing"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
                animationDelay={400}
              />
            </div>
          </div>
        </section>
      </main>
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
