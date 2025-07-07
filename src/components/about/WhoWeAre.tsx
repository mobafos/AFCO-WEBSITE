import Image from 'next/image';
import AnimatedSection from './AnimatedSection';

const WhoWeAre = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-headline font-bold">
                <span className="text-accent">Who </span>
                <span className="text-primary">We Are</span>
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Established in 1998, Asif Farid & Company LLP (AFCO) has evolved into one of Pakistan's premier advisory firms. Our core mission is to empower businesses and professionals through expert, ethical, and forward-thinking solutions. We are built on a foundation of{' '}
                <strong className="text-primary">integrity, strategic insight, and an unwavering commitment</strong> to our clients' success.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With over <strong className="text-primary">5000+ satisfied clients</strong>, we navigate complex legal, tax, and corporate challenges with unparalleled clarity and precision, solidifying our reputation as trusted advisors nationwide.
              </p>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src="https://images.pexels.com/photos/1181345/pexels-photo-1181345.jpeg"
                alt="AFCO team working in a modern office"
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-500 hover:scale-105"
                data-ai-hint="office team"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/50 to-transparent" />
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default WhoWeAre;
