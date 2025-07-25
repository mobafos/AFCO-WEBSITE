
'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Briefcase, Crown } from 'lucide-react';
import { teamData } from '@/lib/teamData';

const badgeMap: { [key: string]: { icon: React.ElementType, text: string } } = {
  'Founder & Principal Partner': { icon: Crown, text: 'Founder' },
  'MANAGING PARTNER / DIRECTOR': { icon: Briefcase, text: 'Partner' },
  'PARTNER / DIRECTOR': { icon: Briefcase, text: 'Partner' },
  'Partner': { icon: Briefcase, text: 'Partner' },
};

const TeamSection = ({ showDescriptions = true }: { showDescriptions?: boolean }) => {
  const leadership = teamData.filter(m => m.category === 'leadership');
  const managers = teamData.filter(m => m.category === 'manager');
  const coreTeam = teamData.filter(m => m.category === 'core');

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
                
                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {leadership.map((partner, index) => {
                        const BadgeIcon = badgeMap[partner.title]?.icon || Briefcase;
                        const badgeText = badgeMap[partner.title]?.text;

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
                                        alt={`Portrait of ${partner.name}, ${partner.title}`}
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
                                    
                                    {badgeText && (
                                        <div className="mb-4">
                                            <span className="flex items-center gap-1.5 bg-primary/10 text-primary font-bold text-xs px-2.5 py-1 rounded-full border border-primary/20">
                                                <BadgeIcon className="h-3.5 w-3.5" />
                                                <span>{badgeText}</span>
                                            </span>
                                        </div>
                                    )}
                                    
                                    {showDescriptions && (
                                      <p className="text-gray-300 text-sm italic flex-grow flex items-center">"{partner.description}"</p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Tier 2: Core Team */}
            <div>
               <h3 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
                    <span className="text-white">Our Core </span>
                    <span className="text-primary">Team</span>
               </h3>

                {/* Managers */}
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-16 mb-20">
                  {managers.map((member, index) => (
                    <div
                      key={index}
                      className="group relative flex flex-col items-center text-center opacity-0 animate-fade-in-up transition-all duration-300 ease-in-out w-full max-w-[280px]"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="relative w-full mb-4">
                        <div className="relative w-[85%] mx-auto p-1.5 bg-gradient-to-br from-primary to-accent transition-all duration-300 group-hover:from-accent group-hover:to-primary group-hover:scale-105">
                           <div className="relative h-[240px] w-full">
                                <Image
                                    src={member.photoUrl}
                                    alt={`Portrait of ${member.name}, ${member.title}`}
                                    fill
                                    className="object-cover object-top"
                                    data-ai-hint="professional portrait team"
                                />
                           </div>
                           <div className="absolute -top-2 -left-2 w-1/3 h-1 bg-primary transition-all duration-300 group-hover:bg-accent"></div>
                           <div className="absolute -top-2 -left-2 w-1 h-1/3 bg-primary transition-all duration-300 group-hover:bg-accent"></div>
                           <div className="absolute -bottom-2 -right-2 w-1/3 h-1 bg-accent transition-all duration-300 group-hover:bg-primary"></div>
                           <div className="absolute -bottom-2 -right-2 w-1 h-1/3 bg-accent transition-all duration-300 group-hover:bg-primary"></div>
                        </div>
                      </div>
                      <div className="w-full text-center px-4">
                          <h5 className="text-2xl font-bold font-headline text-white">{member.name}</h5>
                          <p className="text-base text-primary mb-2">{member.title}</p>
                          {showDescriptions && (
                              <p className="text-sm text-gray-400">{member.description}</p>
                          )}
                      </div>
                    </div>
                  ))}
                </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-16 justify-items-center">
                    {coreTeam.map((member, index) => (
                        <div
                            key={index}
                            className={cn(
                                "group relative flex flex-col items-center text-center opacity-0 animate-fade-in-up transition-all duration-300 ease-in-out hover:scale-105",
                                "w-full max-w-xs",
                                (index === coreTeam.length - 1 && coreTeam.length % 4 !== 0) && 'lg:col-start-2 lg:col-span-2 justify-self-center'
                            )}
                            style={{ animationDelay: `${200 + index * 75}ms` }}
                        >
                            {/* Backplate */}
                            <div className="absolute inset-x-[-8px] inset-y-[-8px] rounded-lg bg-teal-green/10 flex">
                                <div className="w-[calc(100%-4px)] h-full"></div>
                                <div className="w-1 h-full bg-lime-green/50"></div>
                            </div>
                            
                            {/* Card Content */}
                            <div className="relative bg-white/5 w-full pt-8 transition-colors duration-300 group-hover:bg-lime-green">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-24 bg-dark-navy z-0"></div>
                                <div className="relative w-[150px] h-[150px] mx-auto z-10 transition-transform duration-300 group-hover:scale-110">
                                    <Image
                                        src={member.photoUrl}
                                        alt={`Portrait of ${member.name}, ${member.title}`}
                                        width={150}
                                        height={150}
                                        className="object-cover w-full h-full p-2 border border-primary/50 bg-dark-navy transition-transform duration-300 group-hover:scale-110"
                                        data-ai-hint="professional portrait team"
                                    />
                                     <div className="absolute inset-x-2 -bottom-4 h-4 bg-dark-navy z-20"></div>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 h-10 bg-white/5 transition-colors duration-300 group-hover:bg-lime-green"></div>
                            </div>
                            <div className="bg-white/5 w-full text-center p-6 pt-10 transition-colors duration-300 group-hover:bg-lime-green">
                                <h5 className="text-lg font-bold font-headline text-white group-hover:text-primary-foreground">{member.name}</h5>
                                <p className="text-sm text-primary mb-2 group-hover:text-primary-foreground/80">{member.title}</p>
                                {showDescriptions && (
                                    <p className="text-xs text-gray-400 group-hover:text-primary-foreground/70">{member.description}</p>
                                )}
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
