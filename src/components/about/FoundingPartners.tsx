import Image from 'next/image';
import AnimatedSection from './AnimatedSection';
import { Crown, Star, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';

const partners = [
  {
    name: 'Muhammad Farid Khan (Late)',
    title: 'Founder & Principal Partner',
    photoUrl: 'https://i.ibb.co/4ZkHG2sB/1.jpg',
    description: 'Founder of AFCO, known for his integrity and visionary leadership.',
  },
  {
    name: 'Asif Fareed',
    title: 'Senior Managing Partner',
    photoUrl: 'https://i.ibb.co/vxwYq9Nt/4.jpg',
    description: 'Senior Partner and expert in tax, legal, and corporate matters.',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner',
    photoUrl: 'https://i.ibb.co/SDh4jygF/2.jpg',
    description: 'Finance-focused partner with strength in strategy and analysis.',
  },
  {
    name: 'Shazia Mushtaq',
    title: 'Partner',
    photoUrl: 'https://i.ibb.co/Fbbt4x0w/3.jpg',
    description: 'Partner supporting growth with an education and consulting background.',
  },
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
                <div className="group relative h-full">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                  <div className={cn(
                      "relative h-full flex flex-col items-center text-center p-6 rounded-xl bg-white/5 backdrop-blur-lg shadow-lg border border-primary/20 transition-all duration-300",
                      "hover:scale-105"
                  )}>
                      <Image
                          src={partner.photoUrl}
                          alt={`${partner.name} - ${partner.title}`}
                          width={140}
                          height={140}
                          className={cn(
                              'rounded-full object-cover border-4 border-white/10 shadow-xl mb-4 transition-all duration-500',
                              'filter grayscale group-hover:grayscale-0'
                          )}
                          data-ai-hint="professional portrait"
                      />
                      <h4 className="text-2xl font-headline font-bold text-white">{partner.name}</h4>
                      <p className="font-semibold text-primary mb-3">{partner.title}</p>
                      
                      <div className="mb-4">
                          <span className="flex items-center justify-center gap-1.5 bg-primary/10 text-primary font-bold text-xs px-2.5 py-1 rounded-full border border-primary/20">
                              <BadgeIcon className="h-3.5 w-3.5" />
                              <span>{badgeMap[partner.title]?.text}</span>
                          </span>
                      </div>
                      
                      <p className="text-gray-300 text-sm italic flex-grow">"{partner.description}"</p>
                  </div>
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
