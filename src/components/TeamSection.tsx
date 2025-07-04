import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Briefcase, Crown, Star } from 'lucide-react';

const partners = [
  {
    name: 'Muhammad Farid Khan (Late)',
    title: 'Founding Partner',
    photoUrl: 'https://i.ibb.co/ZRhqsMGz/TEST-CLIENT.jpg',
    description: 'A legacy of trust, built on integrity and excellence.',
    isLate: true,
  },
  {
    name: 'Asif Fareed',
    title: 'Senior Partner',
    photoUrl: 'https://i.ibb.co/ZRhqsMGz/TEST-CLIENT.jpg',
    description: 'Driving success through multi-disciplinary expertise.',
  },
  {
    name: 'Shazia Fareed',
    title: 'Partner',
    photoUrl: 'https://i.ibb.co/ZRhqsMGz/TEST-CLIENT.jpg',
    description: 'Leading with precision in corporate and legal compliance.',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner',
    photoUrl: 'https://i.ibb.co/ZRhqsMGz/TEST-CLIENT.jpg',
    description: 'Fostering client growth with strategic financial consulting.',
  },
];

const teamMembers = [
  { name: 'Ali Ahmed', title: 'Senior Tax Consultant', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Fatima Raza', title: 'Legal Associate', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Usman Khan', title: 'Accounts Manager', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Ayesha Malik', title: 'HR Specialist', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Bilal Hassan', title: 'Corporate Advisor', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Sana Javed', title: 'Junior Accountant', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Imran Mirza', title: 'IT Administrator', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Nida Abbasi', title: 'Communication Executive', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Saad Iqbal', title: 'Tax Associate', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Zainab Ali', title: 'Legal Intern', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Fahad Mehmood', title: 'Client Relations Officer', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Hira Faisal', title: 'Administrative Head', photoUrl: 'https://placehold.co/300x300.png' },
];

const badgeMap: { [key: string]: { icon: React.ElementType, text: string } } = {
  'Founding Partner': { icon: Crown, text: 'Founder' },
  'Senior Partner': { icon: Star, text: 'Senior Partner' },
  'Partner': { icon: Briefcase, text: 'Partner' },
};

const TeamSection = () => {
  return (
    <section id="team" className="relative bg-background text-foreground py-20 sm:py-28 overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 -z-10 opacity-5" aria-hidden="true">
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 z-10">
            {/* Section Header */}
            <div className="text-center mb-16 sm:mb-20">
                <h2 className="text-5xl md:text-6xl font-headline font-bold text-dark-navy">
                    Meet Our <span className="text-primary">Team</span>
                </h2>
                <p className="text-muted-foreground mt-4 text-xl max-w-3xl mx-auto">
                    The architects of our success and the guardians of our legacy.
                </p>
            </div>
            
            {/* Tier 1: Leadership Showcase */}
            <div className="relative mb-24 md:mb-32">
                <h3 className="text-3xl md:text-4xl font-headline font-bold text-accent text-center mb-12">
                    Our Leadership
                </h3>
                {/* Connecting Line - decorative */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 hidden md:block" />

                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {partners.map((partner, index) => {
                        const BadgeIcon = badgeMap[partner.title]?.icon || Briefcase;
                        return (
                            <div 
                                key={partner.name}
                                className="group relative opacity-0 animate-fade-in-up"
                                style={{ animationDelay: `${index * 200}ms` }}
                            >
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-500"></div>
                                <div className={cn(
                                    "relative h-full flex flex-col items-center text-center p-6 rounded-xl bg-white/60 backdrop-blur-lg shadow-lg border border-gray-200 transition-all duration-300",
                                    "hover:scale-105"
                                )}>
                                    <Image
                                        src={partner.photoUrl}
                                        alt={`Photo of ${partner.name}`}
                                        width={140}
                                        height={140}
                                        className={cn(
                                            'rounded-full object-cover border-4 border-white shadow-xl mb-4 transition-all duration-500',
                                            partner.isLate ? 'filter grayscale' : 'filter grayscale group-hover:grayscale-0'
                                        )}
                                        data-ai-hint="professional portrait"
                                    />
                                    <h4 className="text-2xl font-headline font-bold text-dark-navy">{partner.name}</h4>
                                    <p className="font-semibold text-primary mb-3">{partner.title}</p>
                                    
                                    <div className="absolute top-4 right-4">
                                        <span className="flex items-center gap-1.5 bg-primary/10 text-primary font-bold text-xs px-2.5 py-1 rounded-full border border-primary/20">
                                            <BadgeIcon className="h-3.5 w-3.5" />
                                            <span>{badgeMap[partner.title]?.text}</span>
                                        </span>
                                    </div>
                                    
                                    <p className="text-muted-foreground mt-2 text-sm italic">"{partner.description}"</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Tier 2: Core Team Gallery */}
            <div>
               <h3 className="text-3xl md:text-4xl font-headline font-bold text-accent text-center mb-12">
                    Our Core Team
               </h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col items-center text-center opacity-0 animate-fade-in-up"
                            style={{ animationDelay: `${200 + index * 75}ms` }}
                        >
                            <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                                <Image
                                    src={member.photoUrl}
                                    alt={`Photo of ${member.name}`}
                                    width={200}
                                    height={200}
                                    className="rounded-xl object-cover shadow-lg transition-all duration-300 group-hover:shadow-primary/40 group-hover:shadow-2xl group-hover:scale-110"
                                    data-ai-hint="professional portrait team"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
                                <div className="absolute bottom-4 left-0 right-0 text-center text-white opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                                    <p className="text-sm font-bold">Meet {member.name.split(' ')[0]}</p>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h5 className="text-lg font-bold font-headline text-dark-navy">{member.name}</h5>
                                <p className="text-sm text-primary">{member.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default TeamSection;
