'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, FileText, Calculator, Briefcase, Scale } from 'lucide-react';
import Link from 'next/link';
import StatItem from '../StatItem';

// A simple stamp icon as it's not in lucide-react
const StampIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M5 22h14" />
    <path d="M5 18h14" />
    <path d="M5 14h14" />
    <path d="M19 14V6c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2v8" />
    <path d="M12 14v4" />
    <path d="M10 18h4" />
  </svg>
);


const floatingIcons = [
  { icon: Scale, className: 'absolute top-[10%] left-[5%] h-12 w-12 opacity-10 -rotate-12' },
  { icon: Calculator, className: 'absolute top-[20%] right-[10%] h-14 w-14 opacity-10 rotate-6' },
  { icon: Briefcase, className: 'absolute bottom-[15%] left-[20%] h-16 w-16 opacity-10 rotate-12' },
  { icon: StampIcon, className: 'absolute bottom-[25%] right-[25%] h-12 w-12 opacity-10 -rotate-6' },
  { icon: FileText, className: 'absolute top-[60%] right-[5%] h-10 w-10 opacity-10 rotate-10' },
  { icon: Scale, className: 'absolute bottom-[10%] left-[55%] h-12 w-12 opacity-10 rotate-3' },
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
      {/* Floating Background Icons */}
      <div className="absolute inset-0 z-0">
        {floatingIcons.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              className={item.className}
              initial={{ y: 0 }}
              animate={{ y: [-10, 10, -10] }}
              transition={{
                duration: 8 + index * 2,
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
      
      <div className="absolute inset-0 bg-gradient-to-br from-dark-navy via-dark-navy/80 to-dark-navy/95 z-0" />

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10">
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
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-accent font-bold transition-colors">
            <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              Company Profile
            </a>
          </Button>
        </motion.div>

        {/* Statistics Section */}
        <motion.div 
            className="w-full max-w-4xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={FADE_UP_VARIANT}
            transition={{ duration: 0.5, delay: 2.2 }}
        >
            <div className="flex flex-col space-y-8 sm:flex-row sm:space-y-0 justify-around items-center rounded-xl bg-black/20 backdrop-blur-sm p-8 border border-white/10">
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
