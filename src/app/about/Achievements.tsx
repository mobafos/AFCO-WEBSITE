
'use client';
import { Trophy, Users, ShieldCheck, Presentation, Globe, Factory, Smile, Repeat, Timer } from 'lucide-react';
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
        ref.current.textContent = `${Math.round(latest).toLocaleString()}${suffix}`;
      }
    });
    return () => unsubscribe();
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

const coreStats = [
  { icon: Users, value: 5000, suffix: '+', label: 'Clients Served' },
  { icon: Trophy, value: 1000, suffix: '+', label: 'Successful Cases' },
  { icon: ShieldCheck, value: 25, suffix: '+', label: 'Years of Experience' },
];

const reachStats = [
  { icon: Presentation, value: 300, suffix: '+', label: 'Trainings Conducted' },
  { icon: Globe, value: 20, suffix: '+', label: 'Cities Covered Nationwide' },
  { icon: Factory, value: 30, suffix: '+', label: 'Industries Served' },
];

const performanceStats = [
  { icon: Smile, value: 98, suffix: '%', label: 'Client Satisfaction Rate' },
  { icon: Repeat, value: 97, suffix: '%', label: 'Client Retention Rate' },
  { icon: Timer, value: 98, suffix: '%', label: 'On-Time Delivery Rate' },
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

        <div className="space-y-20">
          {/* Core Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {coreStats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.15}>
                <div className="bg-white/5 p-8 rounded-lg border border-primary/20 h-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                  <stat.icon className="h-16 w-16 mx-auto text-primary mb-4" />
                  <p className="text-5xl md:text-6xl font-bold text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-lg text-gray-400 mt-2">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Training & Reach */}
          <AnimatedSection delay={0.2}>
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-headline font-bold text-white">
                Training & Global Reach
              </h3>
              <p className="text-md text-gray-400 mt-2 max-w-2xl mx-auto">
                In collaboration with SMEDA, USAID, CNFA, and leading Chambers across Pakistan.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {reachStats.map((stat, index) => (
                <AnimatedSection key={stat.label} delay={0.3 + index * 0.15}>
                  <div className="bg-white/5 p-8 rounded-lg border border-primary/20 h-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                    <stat.icon className="h-16 w-16 mx-auto text-primary mb-4" />
                    <p className="text-5xl md:text-6xl font-bold text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-lg text-gray-400 mt-2">{stat.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
          
          {/* Client-Centric Performance */}
          <AnimatedSection delay={0.4}>
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-headline font-bold text-white">
                Client-Centric Performance
              </h3>
               <p className="text-md text-gray-400 mt-2 max-w-2xl mx-auto">
                Long-term relationships built on reliability, value, and punctual execution.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {performanceStats.map((stat, index) => (
                <AnimatedSection key={stat.label} delay={0.5 + index * 0.15}>
                  <div className="bg-white/5 p-8 rounded-lg border border-primary/20 h-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1">
                    <stat.icon className="h-16 w-16 mx-auto text-primary mb-4" />
                    <p className="text-5xl md:text-6xl font-bold text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-lg text-gray-400 mt-2">{stat.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
