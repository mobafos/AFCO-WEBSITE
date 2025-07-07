import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { Crown, Star, Briefcase } from 'lucide-react';
import Link from 'next/link';

const partners = [
  { name: 'Muhammad Farid Khan (Late)', title: 'Founder & Principal Partner', photoUrl: 'https://i.ibb.co/4ZkHG2sB/1.jpg', tribute: 'A visionary leader whose legacy of integrity continues to guide us.' },
  { name: 'Asif Fareed', title: 'Senior Managing Partner', photoUrl: 'https://i.ibb.co/vxwYq9Nt/4.jpg', tribute: 'Expertly steering the firm with deep knowledge in tax and corporate law.' },
  { name: 'Atif Fareed', title: 'Partner', photoUrl: 'https://i.ibb.co/SDh4jygF/2.jpg', tribute: 'Driving financial strategy and analysis with precision and foresight.' },
  { name: 'Shazia Fareed', title: 'Partner', photoUrl: 'https://i.ibb.co/Fbbt4x0w/3.jpg', tribute: 'Fostering growth through a rich background in education and consulting.' },
];

const badgeMap: { [key: string]: { icon: React.ElementType, text: string } } = {
  'Founder & Principal Partner': { icon: Crown, text: 'Founder' },
  'Senior Managing Partner': { icon: Star, text: 'Senior Partner' },
  'Partner': { icon: Briefcase, text: 'Partner' },
};

const FoundingPartners = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy/95" style={{ backgroundImage: `radial-gradient(ellipse at 50% 50%, hsl(var(--primary) / 0.05), transparent 70%)` }}>
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-accent">Meet Our </span>
              <span className="text-primary">Founding Partners</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
              The architects of our success and the guardians of our values.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => {
            const BadgeIcon = badgeMap[partner.title]?.icon || Briefcase;
            return (
              <AnimatedSection key={partner.name} delay={index * 0.15}>
                <div className="group relative h-full flex flex-col text-center bg-white/5 p-6 rounded-lg border border-primary/20 transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                  <div className="relative mx-auto mb-4">
                    <Image
                      src={partner.photoUrl}
                      alt={`Photo of ${partner.name}`}
                      width={160}
                      height={160}
                      className="rounded-full object-cover border-4 border-white/10 shadow-lg filter grayscale group-hover:grayscale-0 transition-all duration-500"
                      data-ai-hint="professional portrait"
                    />
                  </div>
                  <h3 className="text-xl font-headline font-bold text-white">{partner.name}</h3>
                  <p className="font-semibold text-primary mb-3">{partner.title}</p>
                  <p className="text-gray-400 text-sm flex-grow">"{partner.tribute}"</p>
                  <Link href="#team" className="mt-4 text-sm font-bold text-accent hover:text-primary transition-colors">
                    View Full Bio
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FoundingPartners;
