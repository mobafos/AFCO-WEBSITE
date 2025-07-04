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
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import Masonry from './Masonry';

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

// Component for the circular, glowing, animated stat
const CircularAnimatedStatItem = ({ value, suffix, label, duration = 2000 }: { value: number; suffix: string; label: string; duration?: number }) => {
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
    <div ref={ref} className="relative flex flex-col items-center justify-center w-40 h-40 sm:w-44 sm:h-44 group transition-transform duration-300 ease-in-out hover:scale-110">
      {/* Glow effect */}
      <div className="absolute inset-[-2px] rounded-full bg-primary/20 blur-xl opacity-70 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 animate-pulse" style={{ animationDuration: '4s' }}></div>
      {/* Double border circle */}
      <div className="relative flex items-center justify-center w-full h-full rounded-full bg-primary p-1">
        <div className="flex flex-col items-center justify-center w-full h-full rounded-full border-2 border-primary-foreground/30 bg-primary">
          <p className="text-4xl font-bold text-primary-foreground">
            {count}{suffix}
          </p>
          <p className="text-[10px] font-medium text-primary-foreground tracking-wider uppercase mt-1">{label}</p>
        </div>
      </div>
    </div>
  );
};


const affiliations = [
  { name: 'Prime Advisory Network Ltd. (UK)' },
  { name: 'RITBA' },
  { name: 'Islamabad Bar Council & Bar Association' },
  { name: 'IHCBA' },
  { name: 'Punjab Bar Council' },
  { name: 'Rawalpindi Bar & High Court Bar Associations' },
  { name: 'SECP' },
  { name: 'RCCI' },
];

const whyChooseUsPoints = [
  { icon: BrainCircuit, title: 'Decades of Experience', description: 'Proven expertise and trusted guidance since our founding in 1998.' },
  { icon: BookCopy, title: 'Integrated Legal + Tax', description: 'Seamless in-house advisory for comprehensive and strategic solutions.' },
  { icon: Landmark, title: 'Nationwide Trust', description: 'The preferred choice for leading public and private sector organizations.' },
  { icon: Users, title: '3000+ Clients Served', description: 'A diverse portfolio of satisfied clients from startups to multinationals.' },
  { icon: ShieldCheck, title: 'Ethical & Confidential', description: 'Upholding the highest standards of integrity and client privacy.' },
];

const masonryItems = [
    {
      id: "1",
      img: "https://placehold.co/600x900.png",
      url: "#",
      height: 900,
      hint: "office building",
    },
    {
      id: "2",
      img: "https://placehold.co/600x750.png",
      url: "#",
      height: 750,
      hint: "meeting room",
    },
    {
      id: "3",
      img: "https://placehold.co/600x800.png",
      url: "#",
      height: 800,
      hint: "law books",
    },
    {
      id: "4",
      img: "https://placehold.co/600x600.png",
      url: "#",
      height: 600,
      hint: "handshake business",
    },
    {
      id: "5",
      img: "https://placehold.co/600x1000.png",
      url: "#",
      height: 1000,
      hint: "courtroom gavel",
    },
    {
      id: "6",
      img: "https://placehold.co/600x850.png",
      url: "#",
      height: 850,
      hint: "modern office",
    },
    {
      id: "7",
      img: "https://placehold.co/600x700.png",
      url: "#",
      height: 700,
      hint: "corporate city",
    },
    {
      id: "8",
      img: "https://placehold.co/600x950.png",
      url: "#",
      height: 950,
      hint: "legal documents",
    },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.1 });

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="bg-dark-navy py-20 sm:py-28"
    >
      <div className={cn(
        "container mx-auto px-4 transition-opacity duration-1000 ease-in",
        isVisible ? "opacity-100" : "opacity-0"
      )}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-headline font-bold">
            <span className="text-accent">Trusted Advisors. </span>
            <span className="text-primary">Proven Legacy.</span>
          </h2>
          <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
            Empowering businesses with legal, tax, and corporate clarity since 1998.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start mb-20">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-3 space-y-12">
            <div>
              <h3 className="text-3xl font-headline font-bold text-primary mb-4">Who We Are</h3>
              <p className="text-gray-300 leading-relaxed">
                Established in 1998, Asif Farid & Company LLP (AFCO) has grown into one of Pakistan's most respected advisory firms. Our mission is to empower businesses and professionals by delivering <strong>expert, ethical, and forward-thinking solutions</strong>. We stand for <strong>integrity, diligence, and an unwavering commitment</strong> to our clients' success, navigating complex challenges with clarity and precision.
              </p>
            </div>
              
            <div>
              <h3 className="text-3xl font-headline font-bold text-primary mb-6">Why Choose AFCO?</h3>
              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
                {whyChooseUsPoints.map((point) => (
                   <div key={point.title} className="flex items-start gap-4">
                     <div className="flex-shrink-0 mt-1">
                        <point.icon className="h-8 w-8 text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-lg text-accent">{point.title}</h4>
                       <p className="text-gray-300 text-sm">{point.description}</p>
                     </div>
                   </div>
                ))}
              </div>
            </div>
            
             <div className="pt-4">
               <Button asChild size="lg" className="btn-ripple group sh02 bg-primary text-primary-foreground hover:bg-accent font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors whitespace-normal h-auto">
                 <Link href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-5 w-5" />
                   View Our Company Profile
                 </Link>
               </Button>
             </div>
          </div>

          {/* Right Column (Stats & Affiliations) */}
          <div className="lg:col-span-2 flex flex-col gap-12">
            {/* NEW "By the Numbers" section */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-x-4 gap-y-8 lg:gap-x-2 lg:gap-y-10 lg:justify-around">
              <CircularAnimatedStatItem value={25} suffix="+" label="Years of Trust" />
              <CircularAnimatedStatItem value={3000} suffix="+" label="Clients Served" />
              <CircularAnimatedStatItem value={500} suffix="+" label="Case Wins" />
            </div>

            <Card className="group shadow-lg flex-grow flex flex-col bg-white/5 border-primary/20 transition-all duration-300 hover:bg-primary hover:scale-105">
               <CardHeader>
                  <CardTitle className="text-xl font-headline font-bold text-white transition-colors group-hover:text-primary-foreground">Our Affiliations</CardTitle>
                </CardHeader>
               <CardContent className="p-6 pt-0 flex-grow flex flex-col justify-center">
                 <div className="flex flex-wrap gap-2">
                    {affiliations.map(aff => (
                        <span key={aff.name} className="bg-muted/80 text-foreground text-xs font-semibold px-3 py-1 rounded-full transition-colors group-hover:bg-primary-foreground group-hover:text-primary">{aff.name}</span>
                    ))}
                 </div>
                 <p className="text-sm text-gray-300 mt-4 transition-colors group-hover:text-primary-foreground">
                    Our extensive network ensures we provide world-class insights with local expertise.
                 </p>
               </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-center text-4xl md:text-5xl font-headline font-bold text-primary mb-12">
            Client Testimonials
          </h3>
          <Masonry
            items={masonryItems}
            scaleOnHover={true}
            blurToFocus={true}
            colorShiftOnHover={true}
            hoverScale={1.05}
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
