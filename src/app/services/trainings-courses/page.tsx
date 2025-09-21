
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { Award, Briefcase, Presentation, Video, Users, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';

const TestimonialsSection = dynamic(() => import('@/components/TestimonialsSection'));
const CitiesServedGrid = dynamic(() => import('@/components/trainings/CitiesServedGrid'));
const Footer = dynamic(() => import('@/components/Footer'));

const trainingServices = [
  {
    icon: Briefcase,
    title: 'In-house Trainings',
    description: 'Customized tax and corporate training delivered at your organization.',
  },
  {
    icon: Users,
    title: 'Outsourced Trainings',
    description: 'Programs for SMEs and Chambers of Commerce nationwide.',
  },
  {
    icon: Presentation,
    title: 'E-Filing Workshops',
    description: 'Hands-on workshops for efficient tax and corporate e-filing.',
  },
  {
    icon: Award,
    title: 'Training of Trainers (ToT)',
    description: 'Developing the next generation of professional trainers.',
  },
  {
    icon: Video,
    title: 'Online Webinars',
    description: 'Virtual capacity building on a range of compliance topics.',
  },
  {
    icon: CheckCircle,
    title: 'Corporate Tax Compliance',
    description: 'Specialized courses on advanced corporate tax regulations.',
  },
];

const collaborations = [
  { name: 'Collaborator 1', logo: 'https://i.ibb.co/TpDcnFy/1.png' },
  { name: 'Collaborator 2', logo: 'https://i.ibb.co/G3MbqBcM/2.png' },
  { name: 'Collaborator 3', logo: 'https://i.ibb.co/TBQmbKgf/3.png' },
  { name: 'Collaborator 4', logo: 'https://i.ibb.co/6cM8wp62/4.png' },
  { name: 'Collaborator 5', logo: 'https://i.ibb.co/GQ77rX1B/5.png' },
  { name: 'Collaborator 6', logo: 'https://i.ibb.co/tT256LDx/RCCI.png' },
];

export default function TrainingsPage() {
    const FADE_UP_VARIANT = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };
    
    const scrollerRef = useRef<HTMLDivElement>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const duplicatedLogos = [...collaborations, ...collaborations];

    const startScrolling = useCallback(() => {
        if (intervalRef.current) return;
        intervalRef.current = setInterval(() => {
          if (scrollerRef.current && !isDragging) {
            const scroller = scrollerRef.current;
            if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
              scroller.scrollLeft = 0;
            } else {
              scroller.scrollLeft += 1;
            }
          }
        }, 25);
      }, [isDragging]);
    
      const stopScrolling = useCallback(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }, []);
    
      const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!scrollerRef.current) return;
        stopScrolling();
        setIsDragging(true);
        setStartX(e.pageX - scrollerRef.current.offsetLeft);
        setScrollLeft(scrollerRef.current.scrollLeft);
        scrollerRef.current.style.cursor = 'grabbing';
      };
    
      const handleMouseLeave = () => {
        if (!isDragging) return;
        setIsDragging(false);
        if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
        startScrolling();
      };
    
      const handleMouseUp = () => {
        if (!isDragging) return;
        setIsDragging(false);
        if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
        startScrolling();
      };
    
      const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDragging || !scrollerRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollerRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        scrollerRef.current.scrollLeft = scrollLeft - walk;
      };
      
      useEffect(() => {
        const scroller = scrollerRef.current;
    
        if (scroller) {
          startScrolling();
          scroller.addEventListener('mouseenter', stopScrolling);
          scroller.addEventListener('mouseleave', () => {
              if (!isDragging) startScrolling();
          });
          
          return () => {
              stopScrolling();
              if (scroller) {
                scroller.removeEventListener('mouseenter', stopScrolling);
                scroller.removeEventListener('mouseleave', () => {
                    if (!isDragging) startScrolling();
                });
              }
          };
        }
      }, [startScrolling, stopScrolling, isDragging]);


  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative py-40 md:py-56 text-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <video
                    src="https://videos.pexels.com/video-files/3253412/3253412-uhd_2560_1440_30fps.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="https://images.pexels.com/videos/3253412/pexels-photo-3253412.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-dark-navy/70" />
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(ellipse at 50% 30%, hsl(var(--primary) / 0.15), transparent 70%)`
                    }}
                />
            </div>
            <div className="container mx-auto px-4 relative z-10">
                <motion.h1
                    className="text-4xl md:text-6xl font-headline font-bold mb-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={FADE_UP_VARIANT}
                >
                    Empowering Professionals Across Pakistan
                </motion.h1>
                <motion.p
                    className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={FADE_UP_VARIANT}
                    transition={{ delay: 0.2 }}
                >
                    Training programs in Taxation, Compliance & Corporate Services — Nationwide Reach, Lasting Impact.
                </motion.p>
            </div>
             <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-navy to-transparent" />
        </section>

        {/* Training Services Highlights */}
        <section className="py-20 sm:py-28 bg-dark-navy">
            <div className="container mx-auto px-4">
                <motion.div
                    className="text-center mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={FADE_UP_VARIANT}
                >
                    <h2 className="text-4xl md:text-5xl font-headline font-bold">
                        <span className="text-accent">Our Training </span><span className="text-primary">Offerings</span>
                    </h2>
                    <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                        Comprehensive programs designed to build capacity and ensure compliance.
                    </p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {trainingServices.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={FADE_UP_VARIANT}
                            transition={{ delay: 0.1 * index }}
                        >
                            <Card className="group h-full bg-white/5 border-primary/20 text-center transition-all duration-300 hover:bg-primary/10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                                <CardHeader>
                                <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full border border-primary/30 w-fit transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                                    <service.icon className="h-10 w-10" />
                                </div>
                                </CardHeader>
                                <CardContent>
                                    <CardTitle className="text-xl font-headline font-bold text-white mb-2">{service.title}</CardTitle>
                                    <p className="text-gray-400">{service.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* Collaborations Section */}
        <section className="py-12 sm:py-16 bg-dark-navy/95">
            <div className="container mx-auto px-4">
                 <motion.div
                    className="text-center mb-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={FADE_UP_VARIANT}
                >
                    <h2 className="text-4xl md:text-5xl font-headline font-bold text-white">
                        Proudly Collaborating With
                    </h2>
                </motion.div>
                <motion.div
                     initial="hidden"
                     whileInView="visible"
                     viewport={{ once: true, amount: 0.3 }}
                     variants={FADE_UP_VARIANT}
                     transition={{ delay: 0.2 }}
                >
                    <div
                        ref={scrollerRef}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseUp}
                        onMouseMove={handleMouseMove}
                        onTouchStart={(e) => handleMouseDown(e as any)}
                        onTouchMove={(e) => handleMouseMove(e as any)}
                        onTouchEnd={handleMouseUp}
                        className={cn(
                            "relative w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
                            "cursor-grab select-none"
                        )}
                        >
                        <div className="flex items-center gap-12">
                            {duplicatedLogos.map((item, index) => (
                            <div key={`${item.name}-${index}`} className="flex-shrink-0 pointer-events-none">
                                <Image
                                src={item.logo}
                                alt={`${item.name} logo`}
                                width={300}
                                height={180}
                                className="object-contain filter grayscale hover:grayscale-0 contrast-125 hover:contrast-100 transition-all duration-300"
                                data-ai-hint="logo company"
                                />
                            </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
                <motion.p
                    className="text-center text-lg text-gray-300 mt-12 max-w-3xl mx-auto"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={FADE_UP_VARIANT}
                    transition={{ delay: 0.4 }}
                >
                    AFCO proudly collaborates with national and international organizations to deliver high-impact trainings on taxation and corporate compliance across Pakistan.
                </motion.p>
            </div>
        </section>

        {/* Cities We've Served Section */}
        <CitiesServedGrid />

        {/* Testimonials */}
        <TestimonialsSection />

      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
