import { Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const FoundersQuote = () => {
  return (
    <section className="py-24 sm:py-32 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="relative max-w-3xl mx-auto text-center bg-primary/5 p-8 sm:p-12 rounded-lg border-2 border-dashed border-primary/30">
            <Quote className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-20 w-20 text-primary/10" />
            <blockquote className="text-3xl sm:text-4xl font-headline font-bold text-white italic leading-tight">
              “It is the relationship that matters, not the money.”
            </blockquote>
            <footer className="mt-6 text-lg font-semibold text-gray-300">
              — Muhammad Farid Khan (Late), Founding Partner
            </footer>
            <Quote className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 h-20 w-20 text-primary/10 transform rotate-180" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FoundersQuote;
