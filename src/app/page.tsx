import Navbar from '@/components/Navbar';
import StatItem from '@/components/StatItem';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import ServiceCard from '@/components/ServiceCard';
import { Settings, Award, TrendingUp } from 'lucide-react';
import ClientLogos from '@/components/ClientLogos';
import Typewriter from '@/components/Typewriter';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        <section className="flex flex-col lg:flex-row">
          {/* Left Column */}
          <div 
            className="w-full lg:w-7/12 p-6 sm:p-12 lg:p-16 flex flex-col justify-center"
          >
            <div className="max-w-xl mx-auto lg:mx-0">
              {/* Top Label / Slogan */}
              <p className="font-body uppercase text-primary font-light tracking-2px text-sm md:text-base mb-8 md:mb-10 pt-10 lg:pt-0">
                SINCE 1998
              </p>

              {/* Main Headline */}
              <h1 className="font-headline text-4xl sm:text-5xl md:text-[56px] font-bold leading-tight text-foreground mb-6">
                Pakistan’s Most Trusted{' '}
                <Typewriter
                  words={['Legal', 'Tax', 'Corporate', 'SECP', 'Compliance', 'Advisory']}
                  className="text-primary"
                />{' '}
                Advisors
              </h1>

              {/* Supporting Paragraph */}
              <p className="font-body text-muted-foreground text-base max-w-lg mb-6 md:mb-8">
                Trusted by professionals and enterprises for expert guidance, risk management, and strategic growth.
              </p>

              {/* CTA Buttons Row */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10 md:mb-12">
                <Button className="bg-primary text-primary-foreground font-bold text-sm py-3 px-5 rounded-md shadow-lg hover:bg-primary/90 w-full sm:w-auto">
                  Get Free Quote
                </Button>
                <Button
                  variant="outline"
                  className="font-bold text-sm py-3 px-5 rounded-md w-full sm:w-auto"
                >
                  Explore More
                </Button>
              </div>

              {/* Statistics Section */}
              <div className="flex flex-col space-y-6 sm:flex-row sm:space-y-0 sm:space-x-8 md:space-x-10">
                <StatItem number="456K" label="CASE WINS" />
                <StatItem number="253K" label="CLIENTS" />
                <StatItem number="368K" label="COFFEES" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-5/12 bg-dark-navy flex items-center justify-center relative p-8 md:p-16 min-h-[50vh] lg:min-h-0">
            <div className="relative w-full max-w-sm mx-auto h-[450px] sm:h-[500px] lg:max-w-[450px]">
              <Image
                src="https://placehold.co/300x450.png"
                alt="Lawyer portrait"
                width={300}
                height={450}
                className="rounded-lg shadow-2xl absolute top-0 right-0"
                data-ai-hint="lawyer portrait"
              />
              <Image
                src="https://placehold.co/280x420.png"
                alt="Legal document"
                width={280}
                height={420}
                className="rounded-lg shadow-2xl absolute bottom-0 left-0 z-10"
                data-ai-hint="legal document"
              />
            </div>
          </div>
        </section>

        <section className="bg-background border-t border-b border-border py-12">
          <ClientLogos />
        </section>

        <section id="services" className="bg-secondary py-20 sm:py-28">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard
                icon={Settings}
                number="01"
                title="Professional Services"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
              />
              <ServiceCard
                icon={Award}
                number="02"
                title="Top Legal Experts"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
              />
              <ServiceCard
                icon={TrendingUp}
                number="03"
                title="Competitive Pricing"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque nisl eros, elementum sapient."
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
