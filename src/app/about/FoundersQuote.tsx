
import Image from 'next/image';
import { Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const quotes = [
  {
    text: "It is the relationship that matters, not the money.",
    author: "— Muhammad Farid Khan (Late)"
  },
  {
    text: "You might not have the option to do financial dishonesty with a client as you are not managing their finances — but never ever do professional dishonesty.",
    author: "— Muhammad Farid Khan (Late)"
  }
];

const FoundersQuote = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy/95 text-white" style={{ backgroundImage: `radial-gradient(ellipse at 50% 50%, hsl(var(--primary) / 0.05), transparent 70%)` }}>
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-primary">Words That Built </span>
              <span className="text-accent">Our Legacy</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4">
              Timeless Wisdom from Our Founder
            </p>
          </div>
        </AnimatedSection>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
          {/* Left Side: Founder's Image */}
          <AnimatedSection className="lg:col-span-1" delay={0.1}>
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <Image
                  src="https://i.ibb.co/Gv249thf/ABU.jpg"
                  alt="Portrait of Muhammad Farid Khan (Late), Founder of AFCO"
                  width={240}
                  height={240}
                  className="rounded-2xl object-cover border-4 border-primary/50 shadow-2xl shadow-primary/20"
                  data-ai-hint="founder portrait"
                />
                 <div className="absolute inset-0 rounded-2xl ring-4 ring-primary/50 ring-offset-4 ring-offset-dark-navy/95 animate-pulse" style={{ animationDuration: '3s' }}></div>
              </div>
              <h3 className="text-2xl font-headline font-bold text-white">Muhammad Farid Khan</h3>
              <p className="text-base text-gray-400">Founder & Principal Partner, AFCO LLP</p>
            </div>
          </AnimatedSection>

          {/* Right Side: Quotes */}
          <AnimatedSection className="lg:col-span-2 space-y-10" delay={0.2}>
            {quotes.map((quote, index) => (
              <div key={index} className="relative bg-white/5 p-8 rounded-lg border border-white/10 shadow-lg">
                <Quote className="absolute top-4 left-4 h-12 w-12 text-primary/20" />
                <blockquote className="relative z-10 text-xl md:text-2xl italic text-gray-200 leading-relaxed">
                  {quote.text}
                </blockquote>
                <p className="text-right mt-4 font-semibold text-accent">{quote.author}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FoundersQuote;
