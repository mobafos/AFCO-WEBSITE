
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Scale, Briefcase, FileText, Landmark, Users } from 'lucide-react';
import Link from 'next/link';
import StatItem from '@/components/StatItem';

const AboutHero = () => {
  const headline1 = "About Asif Farid & Company LLP (AFCO) – Pakistan’s Most Trusted Tax, Legal & Corporate Advisors".split(" ");
  const headline2 = "25+ Years of Trust, 5000+ Clients, and a Legacy Built Since 1998".split(" ");
  const signatureText = "Founded by M. Farid Khan (Late), Built on relationships, not just revenue.".split(" ");

  const FADE_UP_VARIANT = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const floatingIcons = [
    { icon: Scale, className: 'absolute top-[15%] left-[10%] h-12 w-12 text-primary/20 animate-float-1 opacity-70' },
    { icon: Briefcase, className: 'absolute top-[30%] right-[15%] h-16 w-16 text-primary/20 animate-float-2 opacity-70' },
    { icon: FileText, className: 'absolute bottom-[20%] left-[20%] h-14 w-14 text-primary/20 animate-float-3 opacity-70' },
    { icon: Landmark, className: 'absolute bottom-[35%] right-[25%] h-12 w-12 text-primary/20 animate-float-1 opacity-70' },
    { icon: Users, className: 'absolute top-[60%] left-[5%] h-16 w-16 text-primary/20 animate-float-2 opacity-70' },
  ];

  return (
    <section className="relative w-full flex flex-col justify-center items-center text-center pt-48 pb-32 overflow-hidden bg-dark-navy text-white">
      {/* Background elements */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <video
          src="https://videos.pexels.com/video-files/4417681/4417681-hd_1920_1080_30fps.mp4"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.pexels.com/videos/4417681/pexels-photo-4417681.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at top left, hsl(var(--primary) / 0.2), transparent 40%),
              radial-gradient(circle at top right, hsl(var(--primary) / 0.2), transparent 40%),
              radial-gradient(circle at bottom left, hsl(var(--primary) / 0.2), transparent 40%)
            `,
          }}
        />

        {/* Floating SVG Icons */}
        <div className="absolute inset-0 hidden md:block">
          {floatingIcons.map((item, index) => {
            const Icon = item.icon;
            return <Icon key={index} className={item.className} />;
          })}
        </div>

        {/* Bottom Fade Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-navy to-transparent pointer-events-none" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-20">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold mb-4 max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.05 }}
        >
          {headline1.map((word, i) => (
            <motion.span key={i} variants={FADE_UP_VARIANT} className="inline-block mr-3">
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.h2
          className="text-lg md:text-2xl font-body text-primary font-semibold mb-10"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.03, delayChildren: 0.5 }}
        >
           {headline2.map((word, i) => (
            <motion.span key={i} variants={FADE_UP_VARIANT} className="inline-block mr-2">
              {word}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          className="font-script text-2xl md:text-3xl text-gray-300 mb-12"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.05, delayChildren: 1.2 }}
        >
          {signatureText.map((word, i) => (
            <motion.span key={i} variants={FADE_UP_VARIANT} className="inline-block mr-2">
              {word}
            </motion.span>
          ))}
        </motion.p>
        
        <motion.div
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16"
          initial="hidden"
          animate="visible"
          variants={FADE_UP_VARIANT}
          transition={{ duration: 0.5, delay: 2 }}
        >
          <Button asChild className="py-3 px-10 text-base bg-primary text-primary-foreground hover:bg-accent font-bold transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/40">
            <Link href="/contact">Contact Us</Link>
          </Button>
          <Button asChild className="py-3 px-10 text-base bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground font-bold transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/40">
            <a href="https://drive.google.com/file/d/1EaAjxezOQIIul9W-1ZgEI72zS-M8N2EW/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              Company Profile
            </a>
          </Button>
        </motion.div>

        {/* Statistics Section */}
        <motion.div 
            className="w-full max-w-4xl mx-auto p-8"
            initial="hidden"
            animate="visible"
            variants={FADE_UP_VARIANT}
            transition={{ duration: 0.5, delay: 2.2 }}
        >
            <div className="flex flex-col space-y-8 sm:flex-row sm:space-y-0 justify-around items-center">
              <StatItem value={5000} suffix="+" label="SATISFIED CLIENTS" />
              <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
              <StatItem value={1000} suffix="+" label="SUCCESSFUL CASES" />
              <div className="h-12 w-px bg-white/30 hidden sm:block"></div>
              <StatItem value={25} suffix="+" label="YEARS OF TRUST" />
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
