import Navbar from '@/components/Navbar';
import StatItem from '@/components/StatItem';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow flex flex-col lg:flex-row relative">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Law library background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          priority
          data-ai-hint="law library"
        />
        <div className="absolute inset-0 bg-dark-navy/80 z-10"></div>

        {/* Left Column */}
        <div 
          className="w-full lg:w-1/2 p-8 sm:p-12 md:p-16 flex flex-col justify-center relative z-20"
        >
          <div className="max-w-xl mx-auto lg:mx-0">
            {/* Top Label / Slogan */}
            <p className="font-body uppercase text-primary font-light tracking-2px text-sm md:text-base mb-8 md:mb-10 pt-10 lg:pt-0">
              LEGALIZED SINCE 2002
            </p>

            {/* Main Headline */}
            <h1 className="font-headline text-4xl sm:text-5xl md:text-[56px] font-bold leading-tight text-white mb-6">
              People Do Not Win
              <br />
              People Fights – <span className="text-primary">Lawyers Do</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="font-body text-white/80 text-base max-w-lg mb-6 md:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10 md:mb-12">
              <Button className="bg-primary text-primary-foreground font-bold text-sm py-3 px-5 rounded-md shadow-lg hover:bg-primary/90 w-full sm:w-auto">
                Get Free Quote
              </Button>
              <Button
                variant="outline"
                className="font-bold text-sm py-3 px-5 rounded-md border-2 border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
              >
                Explore More
              </Button>
            </div>

            {/* Statistics Section */}
            <div className="flex flex-col space-y-6 sm:flex-row sm:space-y-0 sm:space-x-8 md:space-x-10">
              <StatItem number="456K" label="CASE WINS" numberColor="text-white" />
              <StatItem number="253K" label="CLIENTS" numberColor="text-white" />
              <StatItem number="368K" label="COFFEES" numberColor="text-white" />
            </div>
          </div>
        </div>

        {/* Right Column (empty to show background) */}
        <div className="w-full lg:w-1/2 relative z-20 min-h-[50vh] lg:min-h-0">
          {/* This column is empty but takes up space, allowing the background image to be visible. */}
        </div>
      </main>
    </div>
  );
}
