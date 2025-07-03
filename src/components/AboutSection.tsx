'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  BrainCircuit,
  BookCopy,
  Landmark,
  Users,
  ShieldCheck,
  FileText,
  Quote,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// Custom hook to detect when an element is visible on screen
const useIntersectionObserver = (
  ref: React.RefObject<HTMLElement>,
  options: IntersectionObserverInit
): boolean => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIntersecting(true);
        observer.disconnect();
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return isIntersecting;
};

// Animated stat item for the "By the Numbers" card
const AnimatedStatItem = ({ value, suffix, label, duration = 2000 }: { value: number; suffix: string; label: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.5 });

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = value;
      if (start === end) {
        setCount(end);
        return;
      }

      let startTime: number | null = null;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        const easedProgress = 1 - Math.pow(2, -10 * percentage);
        const currentCount = Math.floor(easedProgress * end);
        setCount(currentCount);

        if (progress < duration) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isVisible, value, duration]);

  return (
    <div ref={ref} className="text-center transition-transform duration-300 hover:scale-110">
      <p className="text-4xl md:text-5xl font-bold text-primary">
        {count}{suffix}
      </p>
      <p className="text-sm font-medium text-muted-foreground mt-1">{label}</p>
    </div>
  );
};


const affiliations = [
  { name: 'SECP' },
  { name: 'Pakistan Bar Council' },
  { name: 'Prime Advisory Network (UK)' },
  { name: 'Chartered Accountants & Legal Firms Network' },
];

const whyChooseUsPoints = [
  { icon: BrainCircuit, title: '25+ Years of Experience', description: 'Proven expertise and trusted guidance since our founding in 1998.' },
  { icon: BookCopy, title: 'Integrated Legal + Tax', description: 'Seamless in-house advisory for comprehensive and strategic solutions.' },
  { icon: Landmark, title: 'Trusted by Institutions', description: 'The preferred choice for leading public and private sector organizations.' },
  { icon: Users, title: '3000+ Clients Served', description: 'A diverse portfolio of satisfied clients from startups to multinationals.' },
  { icon: ShieldCheck, title: 'Ethical & Confidential', description: 'Upholding the highest standards of integrity and client privacy.' },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="bg-background py-20 sm:py-28 bg-gradient-to-b from-background to-primary/5"
    >
      <div className={cn(
        "container mx-auto px-4 transition-opacity duration-1000 ease-in",
        isVisible ? "opacity-100" : "opacity-0"
      )}>
        {/* Section Header */}
        <div className="text-center mb-16">
           <p className="font-body uppercase text-primary font-light tracking-widest text-base md:text-lg mb-4">
            Since 1998
          </p>
          <h2 className="text-5xl md:text-6xl font-headline font-bold">
            <span className="text-accent">Trusted Advisors. </span>
            <span className="text-primary">Proven Legacy.</span>
          </h2>
          <p className="text-foreground mt-4 text-xl max-w-3xl mx-auto">
            Empowering businesses with legal, tax, and corporate clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-3 space-y-12">
            <div>
              <h3 className="text-3xl font-headline font-bold text-foreground mb-4">Who We Are</h3>
              <p className="text-muted-foreground leading-relaxed">
                Established in 1998, Asif Farid & Company LLP (AFCO) has grown into one of Pakistan's most respected advisory firms. Our mission is to empower businesses and professionals by delivering <strong>expert, ethical, and forward-thinking solutions</strong>. We stand for <strong>integrity, diligence, and an unwavering commitment</strong> to our clients' success, navigating complex challenges with clarity and precision.
              </p>
            </div>
              
            <div>
              <h3 className="text-3xl font-headline font-bold text-foreground mb-6">Why Choose AFCO?</h3>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
                {whyChooseUsPoints.map((point) => (
                   <div key={point.title} className="flex items-start gap-4">
                     <div className="flex-shrink-0 mt-1">
                        <point.icon className="h-8 w-8 text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-lg text-foreground">{point.title}</h4>
                       <p className="text-muted-foreground text-sm">{point.description}</p>
                     </div>
                   </div>
                ))}
              </div>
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

          {/* Right Column (Tribute, Stats & Affiliations) */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="shadow-lg bg-muted/30 border-primary/20">
              <CardContent className="p-6 text-center">
                <Quote className="h-10 w-10 text-primary mx-auto mb-4" />
                <blockquote className="text-lg font-medium text-foreground italic">
                  “It is the relationship that matters, not the money.”
                </blockquote>
                <p className="text-muted-foreground mt-4 text-sm">
                  — Muhammad Farid Khan (Late), Founding Partner
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-headline font-bold text-foreground text-center">By the Numbers</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                   <AnimatedStatItem value={25} suffix="+" label="Years in Service" />
                   <AnimatedStatItem value={500} suffix="+" label="Successful Cases" />
                   <AnimatedStatItem value={3000} suffix="+" label="Valued Clients" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
               <CardHeader>
                  <CardTitle className="text-xl font-headline font-bold text-foreground">Our Affiliations</CardTitle>
                </CardHeader>
               <CardContent className="p-6 pt-0">
                 <div className="flex flex-wrap gap-2">
                    {affiliations.map(aff => (
                        <span key={aff.name} className="bg-muted text-muted-foreground text-xs font-semibold px-3 py-1 rounded-full">{aff.name}</span>
                    ))}
                 </div>
                 <p className="text-sm text-muted-foreground mt-4">
                    Our extensive network ensures we provide world-class insights with local expertise.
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
