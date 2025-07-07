'use client';
import { Trophy, Users, ShieldCheck } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';

const AnimatedCounter = ({ value, suffix = '' }: { value: number, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useSpring(count, { damping: 30, stiffness: 100 });

  useEffect(() => {
    if (isInView) {
      const animation = animate(count, value, {
        duration: 2.5,
        ease: 'easeOut',
      });
      return animation.stop;
    }
  }, [isInView, count, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toLocaleString();
      }
    });
    return () => unsubscribe();
  }, [rounded]);

  return <span ref={ref}>{suffix}</span>;
};

const stats = [
  { icon: Users, value: 5000, label: 'Clients Served' },
  { icon: Trophy, value: 1000, label: 'Successful Cases' },
  { icon: ShieldCheck, value: 25, label: 'Years of Experience' },
];

const recognitions = [
  'SECP Registered Limited Liability Partnership',
  'Registered Income Tax Bar Association (RITBA)',
  'Islamabad & Punjab Bar Council Memberships',
  'Prime Advisory Network (UK) Affiliate',
  'Islamabad High Court Bar Association (IHCBA)',
  'Rawalpindi Chamber of Commerce (RCCI)',
];

const Achievements = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy/95" style={{ backgroundImage: `radial-gradient(ellipse at 50% 50%, hsl(var(--accent) / 0.05), transparent 70%)` }}>
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-accent">Our </span>
              <span className="text-primary">Achievements</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
              A legacy defined by measurable success and unwavering professional standards.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.15}>
              <div className="bg-white/5 p-8 rounded-lg border border-primary/20">
                <stat.icon className="h-16 w-16 mx-auto text-primary mb-4" />
                <p className="text-5xl md:text-6xl font-bold text-white">
                  <AnimatedCounter value={stat.value} />+
                </p>
                <p className="text-lg text-gray-400 mt-2">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3}>
          <div className="text-center">
            <h3 className="text-3xl font-headline font-bold text-white mb-8">Key Recognitions & Certifications</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {recognitions.map(rec => (
                <div key={rec} className="bg-accent/10 text-accent font-semibold px-4 py-2 rounded-full border border-accent/20">
                  {rec}
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Achievements;
