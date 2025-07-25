
import AnimatedSection from './AnimatedSection';
import { Clock, Users, ShieldCheck, Landmark, GitMerge, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const points = [
  { icon: Clock, title: '25+ Years of Experience', description: 'Decades of proven expertise and trusted guidance since our founding in 1998.' },
  { icon: GitMerge, title: 'Integrated Legal & Tax', description: 'Seamless in-house advisory for comprehensive and strategically sound solutions.' },
  { icon: Users, title: '5000+ Satisfied Clients', description: 'A diverse portfolio of satisfied clients ranging from startups to multinational corporations.' },
  { icon: Landmark, title: 'Nationwide Trust', description: 'The preferred choice for leading public and private sector organizations across Pakistan.' },
  { icon: ShieldCheck, title: 'Ethical & Confidential', description: 'Upholding the highest standards of integrity, professionalism, and absolute client privacy.' },
  { icon: Award, title: 'Affordable Excellence', description: 'Delivering world-class advisory services at competitive and transparent price points.' },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-primary">Why </span>
              <span className="text-accent">Choose AFCO?</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
              Our commitment to excellence is reflected in every aspect of our service.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => (
            <AnimatedSection key={point.title} delay={index * 0.1}>
              <Card className="h-full bg-white/5 border-primary/20 text-center transition-all duration-300 hover:bg-primary/10 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2">
                <CardHeader>
                  <div className="mx-auto bg-primary/20 text-primary p-4 rounded-full border border-primary/30 w-fit">
                    <point.icon className="h-10 w-10" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl font-headline font-bold text-white mb-2">{point.title}</CardTitle>
                  <p className="text-gray-400">{point.description}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
