
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Briefcase, Scale, BarChart, Folder, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';
import StatItem from '../StatItem';

const floatingIcons = [
  { icon: Scale, className: 'absolute top-[10%] left-[5%] h-16 w-16 text-primary opacity-10 -rotate-12 filter blur-sm' },
  { icon: BarChart, className: 'absolute top-[20%] right-[10%] h-14 w-14 text-accent opacity-10 rotate-6 filter blur-sm' },
  { icon: Briefcase, className: 'absolute bottom-[15%] left-[20%] h-16 w-16 text-primary opacity-10 rotate-12 filter blur-sm' },
  { icon: Folder, className: 'absolute bottom-[25%] right-[25%] h-12 w-12 text-accent opacity-10 -rotate-6 filter blur-sm' },
  { icon: ClipboardCheck, className: 'absolute top-[60%] right-[5%] h-14 w-14 text-primary opacity-10 rotate-10 filter blur-sm' },
  { icon: Scale, className: 'absolute bottom-[10%] left-[55%] h-12 w-12 text-accent opacity-10 rotate-3 filter blur-sm' },
];

const AboutHero = () => {
  const headline1 = "Leading Tax, Legal & Corporate Advisors in Pakistan".split(" ");
  const headline2 = "25+ Years of Trust, 5000+ Clients, and a Legacy Built Since 1998".split(" ");
  const signatureText = "Founded by Muhammad Farid Khan. Built on relationships, not just revenue.".split("");

  const FADE_UP_VARIANT = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative w-full flex flex-col justify-center items-center text-center py-24 md:py-36 overflow-hidden bg-dark-navy text-white">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 bg-dark-navy">
         <div
            className="absolute inset-0"
            style={{
                backgroundImage: `
                    linear-gradient(to bottom right, hsl(var(--primary) / 0.05), transparent 50%),
                    radial-gradient(ellipse at 15% 25%, hsl(var(--accent) / 0.1), transparent 70%),
                    radial-gradient(ellipse at 85% 75%, hsl(var(--accent) / 0.1), transparent 70%)
                `
            }}
        />
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-soft-light"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy/50 via-dark-navy/80 to-dark-navy" />
      </div>

      {/* Floating Background Icons */}
      <div className="absolute inset-0 z-10 hidden md:block">
        {floatingIcons.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              className={item.className}
              initial={{ y: 0, x: 0 }}
              animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
              transition={{
                duration: 12 + index * 3,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut'
              }}
            >
              <Icon />
            </motion.div>
          );
        })}
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-20">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold mb-4"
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
          transition={{ staggerChildren: 0.02, delayChildren: 1.2 }}
        >
          {signatureText.map((char, i) => (
            <motion.span key={i} variants={FADE_UP_VARIANT} className="inline-block">
              {char === " " ? " " : char}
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
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent font-bold transition-colors">
            <Link href="#contact">Contact Us</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold transition-colors">
            <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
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
