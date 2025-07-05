
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Briefcase, Crown, Star } from 'lucide-react';

const partners = [
  {
    name: 'M. Farid Khan (Late)',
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

const teamMembers = [
  { name: 'Mohsin Ali Syed', title: 'Manager Tax & Admin', photoUrl: 'https://i.ibb.co/wFHcpVFj/10.jpg', shortName: 'Mohsin' },
  { name: 'Sheraz Akram', title: 'Tax & Accounts Specialist', photoUrl: 'https://i.ibb.co/Q7rqrt5h/8.jpg', shortName: 'Sheraz' },
  { name: 'Hafiz Irfan Shabber Kayani', title: 'Legal Associate', photoUrl: 'https://i.ibb.co/Pv86QCcK/5.jpg', shortName: 'Irfan' },
  { name: 'Rizwan Shabber Kayani', title: 'Legal & Regulatory Advisor', photoUrl: 'https://i.ibb.co/SHvhnsd/9.jpg', shortName: 'Rizwan' },
  { name: 'Ch. Saad Bin Shafique', title: 'Legal Associate', photoUrl: 'https://i.ibb.co/jvDV32n6/4.jpg', shortName: 'Saad' },
  { name: 'Aazam Khan', title: 'Associate', photoUrl: 'https://i.ibb.co/1YR1Mz8s/2.jpg', shortName: 'Aazam' },
  { name: 'Hamdoon Ibrahim Joiya', title: 'Legal Associate', photoUrl: 'https://i.ibb.co/XrMtYQQB/3.jpg', shortName: 'Hamdoon' },
  { name: 'Zulqarnain Abbasi', title: 'Tax & Corporate Division Associate', photoUrl: 'https://i.ibb.co/S4S1gTyk/1.jpg', shortName: 'Zulqarnain' },
  { name: 'Ms. Sadeem Abbasi', title: 'Communication Executive', photoUrl: 'https://i.ibb.co/tw09W93k/11.jpg', shortName: 'Sadeem' },
  { name: 'Muhammad Imtiaz Khan', title: 'Accounts Manager', photoUrl: 'https://i.ibb.co/fwmDm0B/7.jpg', shortName: 'Imtiaz' },
  { name: 'Mujahid Abbas Gondal', title: 'Tax and Corporate Intern', photoUrl: 'https://i.ibb.co/bj4HLYh8/6.jpg', shortName: 'Mujahid' },
  { name: 'Back Office Team', title: 'Administrative & Operational Team', photoUrl: 'https://i.ibb.co/0yTzSgpL/12.jpg', shortName: 'Back Office Team' },
];

const badgeMap: { [key: string]: { icon: React.ElementType, text: string } } = {
  'Founder & Principal Partner': { icon: Crown, text: 'Founder' },
  'Senior Managing Partner': { icon: Star, text: 'Senior Partner' },
  'Partner': { icon: Briefcase, text: 'Partner' },
};

const TeamSection = () => {
  return (
    <section id="team" className="relative bg-dark-navy text-white py-20 sm:py-28 overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute inset-0 -z-10 opacity-10" aria-hidden="true">
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 z-10">
            {/* Section Header */}
            <div className="text-center mb-16 sm:mb-20">
                <h2 className="text-5xl md:text-6xl font-headline font-bold">
                    <span className="text-primary">Meet Our </span>
                    <span className="text-accent">Team</span>
                </h2>
                <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
                    The architects of our success and the guardians of our legacy.
                </p>
            </div>
            
            {/* Tier 1: Leadership Showcase */}
            <div className="relative mb-24 md:mb-32">
                <h3 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
                    <span className="text-white">Our </span>
                    <span className="text-primary">Leadership</span>
                </h3>
                {/* Connecting Line - decorative */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/20 hidden md:block" />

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
                                        <span className="flex items-center gap-1.5 bg-primary/10 text-primary font-bold text-xs px-2.5 py-1 rounded-full border border-primary/20">
                                            <BadgeIcon className="h-3.5 w-3.5" />
                                            <span>{badgeMap[partner.title]?.text}</span>
                                        </span>
                                    </div>
                                    
                                    <p className="text-gray-300 text-sm italic">"{partner.description}"</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Tier 2: Core Team Gallery */}
            <div>
               <h3 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
                    <span className="text-white">Our Core </span>
                    <span className="text-primary">Team</span>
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
                                    alt={`${member.name} - ${member.title}`}
                                    width={200}
                                    height={200}
                                    className="rounded-xl object-cover shadow-lg transition-all duration-300 group-hover:shadow-primary/40 group-hover:shadow-2xl group-hover:scale-110"
                                    data-ai-hint="professional portrait team"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
                                <div className="absolute bottom-4 left-0 right-0 text-center text-white opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                                    <p className="inline-block bg-gradient-to-r from-primary to-accent px-3 py-1 text-sm font-bold text-primary-foreground rounded-md shadow-lg">Meet {member.shortName}</p>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h5 className="text-lg font-bold font-headline text-white">{member.name}</h5>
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
