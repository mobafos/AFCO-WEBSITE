
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Users, FileCheck, CalendarDays, Briefcase } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesSidebar from '@/components/ServicesSidebar';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import { servicesData } from '@/lib/servicesData';
import TimelineCard from '@/components/TimelineCard';
import Typewriter from '@/components/Typewriter';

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

// Animated counter component
const AnimatedCounter = ({ value, duration = 2000 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = value;
      let startTime: number | null = null;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        const easedProgress = 1 - Math.pow(2, -10 * percentage); // easeOutExpo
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

  return <span ref={ref}>{count}</span>;
};


export default function ServicesPage() {
    const stats = [
        { icon: Users, value: 5000, suffix: '+', label: 'Satisfied Clients' },
        { icon: FileCheck, value: 1000, suffix: '+', label: 'Successful Cases' },
        { icon: CalendarDays, value: 25, suffix: '+', label: 'Years in Practice' },
    ];

  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative bg-dark-navy text-white pt-32 pb-20 md:pt-48 md:pb-28 text-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] z-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy z-0" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <h1 className="text-5xl md:text-6xl font-headline font-bold mb-4">
                    Explore Our Services
                  </h1>
                  <div className="text-primary text-3xl md:text-4xl font-bold h-12 mb-6">
                    <Typewriter words={['Legal', 'Tax', 'Corporate', 'Compliance', 'Strategy']} />
                  </div>
                  <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
                    AFCO LLP offers expert Taxation, Legal, HR, and Corporate Consultancy Services — Trusted by 5,000+ Clients Since 1998.
                  </p>
              </div>
            
              {/* Animated Stat Bar */}
              <div className="mt-12 mb-12 max-w-4xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12">
                      {stats.map((stat, index) => (
                          <div key={index} className="flex items-center gap-3">
                              <stat.icon className="h-10 w-10 text-primary" />
                              <div>
                                  <p className="text-3xl font-bold text-white text-left">
                                      <AnimatedCounter value={stat.value} />{stat.suffix}
                                  </p>
                                  <p className="text-sm text-gray-400 text-left">{stat.label}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-dark-navy hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg w-full sm:w-auto transition-colors">
                  <Link href="#services-timeline">
                    <Briefcase className="mr-2 h-5 w-5" /> View All Services
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg py-4 px-8 w-full sm:w-auto glow-on-hover">
                   <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                     <FileText className="mr-2 h-5 w-5" /> Download Company Profile
                   </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[-1px] left-0 right-0 h-32 bg-gradient-to-t from-dark-navy to-transparent pointer-events-none" />
        </section>

        {/* Main Content Section */}
        <div id="services-timeline" className="container mx-auto px-4 py-20 sm:py-28">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
            {/* Sticky Sidebar */}
            <aside className="lg:w-1/4 lg:sticky lg:top-24 self-start">
              <ServicesSidebar services={servicesData.map(s => ({id: s.id, title: s.title, icon: s.icon}))} />
            </aside>

            {/* Services Timeline */}
            <div className="lg:w-3/4 flex-grow">
              <div className="relative pl-8 border-l-2 border-primary/30">
                  {/* The central timeline line - animated */}
                  <div 
                    className="absolute top-0 left-[-2px] w-1 h-full bg-primary origin-top"
                    style={{ animation: 'timeline-growth 3s ease-out forwards' }}
                  />
                  
                  {servicesData.map((service, index) => (
                    <TimelineCard key={service.id} service={service} />
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
                    Not sure which service suits you?
                 </h2>
                 <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                    Let our experts guide you. We provide personalized consultations to understand your unique needs and recommend the most effective solutions for your business.
                 </p>
                 <Button asChild size="lg" className="sh02 bg-primary text-primary-foreground hover:bg-accent font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                    <Link href="/#contact">Talk to an Expert</Link>
                 </Button>
            </div>
        </section>

      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
