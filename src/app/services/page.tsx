
'use client';

import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesSidebar from '@/components/ServicesSidebar';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import { servicesData } from '@/lib/servicesData';
import TimelineCard from '@/components/TimelineCard';

export default function ServicesPage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative py-32 md:py-48 text-center overflow-hidden bg-grid-white/[0.05]">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto opacity-0 animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl font-headline font-bold">
                <span className="text-primary">Our Expertise,</span> <span className="text-white">Delivered with Purpose</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
                Explore AFCO’s Complete Range of Tax, Legal & Consultancy Services
              </p>
              <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4" style={{ animationDelay: '0.4s' }}>
                <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-dark-navy hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg w-full sm:w-auto transition-colors">
                  <Link href="#services-timeline">
                    Explore Services
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg py-4 px-8 w-full sm:w-auto glow-on-hover">
                   <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                     <FileText className="mr-2 h-5 w-5" />
                     View Company Profile
                   </a>
                </Button>
              </div>
            </div>
          </div>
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
