import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { CheckCircle2, FileText } from 'lucide-react';
import Link from 'next/link';

const AboutStatItem = ({ value, suffix, label }: { value: number, suffix: string, label: string }) => (
    <div className="text-center">
        <p className="text-4xl md:text-5xl font-bold text-primary">
            {value}{suffix}
        </p>
        <p className="text-sm font-medium text-muted-foreground mt-1">{label}</p>
    </div>
);

const affiliations = [
    { name: 'SECP' },
    { name: 'Pakistan Bar Council' },
    { name: 'Prime Advisory Network (UK)' },
    { name: 'Chartered Accountants & Legal Firms Network' },
];

const whyChooseUsPoints = [
    'Decades of proven experience and trust since 1998.',
    'Integrated in-house legal and tax advisory for comprehensive solutions.',
    'A cross-disciplinary team of seasoned professionals.',
    'Trusted by leading public and private institutions nationwide.',
    'Commitment to personalized, ethical, and confidential support.',
];

const AboutSection = () => {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-headline font-bold">
            <span className="text-accent">Trusted Advisors, </span>
            <span className="text-primary">Proven Results</span>
          </h2>
          <p className="text-foreground mt-4 text-xl max-w-3xl mx-auto">
            Discover why AFCO is Pakistan’s premier partner for legal, tax, and corporate excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-headline font-bold text-foreground mb-4">Who We Are</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Established in 1998, Asif Farid & Company LLP (AFCO) has grown into one of Pakistan's most respected advisory firms. Our mission is to empower businesses and professionals by delivering expert, ethical, and forward-thinking solutions. We stand for integrity, diligence, and an unwavering commitment to our clients' success, navigating complex challenges with clarity and precision.
                </p>
              </div>
              
              <div>
                <h3 className="text-3xl font-headline font-bold text-foreground mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  {whyChooseUsPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
               <div className="pt-4">
                 <Button asChild size="lg" className="btn-ripple group sh02 bg-primary text-primary-foreground hover:bg-dark-navy hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                   <Link href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-5 w-5" />
                     View Our Company Profile
                   </Link>
                 </Button>
               </div>
            </div>
          </div>

          {/* Right Column (Stats & Affiliations) */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h4 className="text-xl font-headline font-bold text-foreground mb-4">By the Numbers</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                   <AboutStatItem value={25} suffix="+" label="Years of Service" />
                   <AboutStatItem value={500} suffix="+" label="Successful Cases" />
                   <AboutStatItem value={3000} suffix="+" label="Valued Clients" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
               <CardContent className="p-6">
                 <h4 className="text-xl font-headline font-bold text-foreground mb-4">Our Affiliations</h4>
                 <div className="flex flex-wrap gap-2">
                    {affiliations.map(aff => (
                        <span key={aff.name} className="bg-muted text-muted-foreground text-xs font-semibold px-3 py-1 rounded-full">{aff.name}</span>
                    ))}
                 </div>
                 <p className="text-sm text-muted-foreground mt-4">
                    Our extensive network ensures we provide world-class insights with local expertise. We serve a diverse client base from startups and SMEs to large corporations and multinationals.
                 </p>
               </CardContent>
            </Card>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
