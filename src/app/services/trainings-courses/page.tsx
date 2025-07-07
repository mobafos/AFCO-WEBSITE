
'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import TestimonialsSection from '@/components/TestimonialsSection';
import InteractiveMap from '@/components/trainings/InteractiveMap';
import { Award, Briefcase, Presentation, Video, Users, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
  { name: 'SMEDA', logo: 'https://i.postimg.cc/k4zJ5gTf/smeda-logo.png' },
  { name: 'USAID', logo: 'https://i.postimg.cc/9MXdZ7dM/usaid-logo.png' },
  { name: 'ICCI', logo: 'https://i.postimg.cc/W3dKfYhN/icci-logo.png' },
  { name: 'RCCI', logo: 'https://i.postimg.cc/T3yQYtN8/rcci-logo.png' },
  { name: 'CNFA', logo: 'https://i.postimg.cc/fyC7pCjM/cnfa-logo.png' },
  { name: 'NBDP', logo: 'https://i.postimg.cc/j2t7bXYP/nbdp-logo.png' },
];

const CollaborationsCarousel = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>();

  const duplicatedLogos = [...collaborations, ...collaborations];

  const animateScroll = useCallback(() => {
    if (scrollerRef.current) {
      const scroller = scrollerRef.current;
      scroller.scrollLeft += 0.5; // Slower speed
      if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    }
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, []);

  useEffect(() => {
    startScrolling();
    return () => stopScrolling();
  }, [animateScroll]);

  const startScrolling = () => {
    if (animationFrameId.current) return;
    animationFrameId.current = requestAnimationFrame(animateScroll);
  };

  const stopScrolling = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = undefined;
    }
  };

  return (
    <div
      ref={scrollerRef}
      onMouseEnter={stopScrolling}
      onMouseLeave={startScrolling}
      className="relative w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
    >
      <div className="flex items-center gap-16">
        {duplicatedLogos.map((item, index) => (
          <div key={`${item.name}-${index}`} className="flex-shrink-0">
            <Image
              src={item.logo}
              alt={`${item.name} logo`}
              width={150}
              height={80}
              className="object-contain filter grayscale hover:grayscale-0 contrast-125 hover:contrast-100 transition-all duration-300"
              data-ai-hint="logo company"
            />
          </div>
        ))}
      </div>
    </div>
  );
};


export default function TrainingsPage() {
    const FADE_UP_VARIANT = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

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
        <section className="py-20 sm:py-28 bg-dark-navy/95" style={{ backgroundImage: `radial-gradient(ellipse at 50% 50%, hsl(var(--accent) / 0.05), transparent 70%)` }}>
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
                    <CollaborationsCarousel />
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

        {/* City Training Coverage – Interactive Map */}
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
                        <span className="text-primary">Our Training </span><span className="text-accent">Footprint</span>
                    </h2>
                    <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                        From metropolitan hubs to developing regions, we are committed to nationwide empowerment.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <InteractiveMap />
                </motion.div>
                <motion.p
                     className="text-center text-lg text-gray-300 mt-16 max-w-3xl mx-auto"
                     initial="hidden"
                     whileInView="visible"
                     viewport={{ once: true, amount: 0.3 }}
                     variants={FADE_UP_VARIANT}
                 >
                    Our programs have empowered professionals from over 12+ cities through certified tax trainings and electronic filing workshops.
                 </motion.p>
            </div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection />
        
        {/* Call-to-Action Section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
                    Want AFCO to Train Your Organization?
                 </h2>
                 <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                    We offer tailored training solutions to meet the specific needs of your team. Let's discuss how we can help you achieve your learning and development goals.
                 </p>
                 <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <Button asChild size="lg" className="sh02 bg-primary text-primary-foreground hover:bg-accent font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                        <Link href="/contact">Request a Training</Link>
                    </Button>
                     <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-dark-navy font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                        <Link href="#">Join a Webinar</Link>
                    </Button>
                 </div>
            </div>
        </section>

      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
