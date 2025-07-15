
import { servicesData } from '@/lib/servicesData';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2, Star } from 'lucide-react';
import type { Metadata } from 'next';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import dynamic from 'next/dynamic';

const Footer = dynamic(() => import('@/components/Footer'));

// Generate metadata for SEO
export async function generateMetadata({ params: { slug } }: { params: { slug: string } }): Promise<Metadata> {
  const service = servicesData.find(s => s.id === slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: `${service.title}`,
    description: service.tagline,
    openGraph: {
        title: `${service.title} | AFCO LLP`,
        description: service.tagline,
        url: `/services/${service.id}`,
    },
    alternates: {
      canonical: `/services/${service.id}`,
    },
  };
}

// Generate static paths for all services
export async function generateStaticParams() {
  return servicesData.map(service => ({
    slug: service.id,
  }));
}

const testimonials: {[key: string]: { quote: string, author: string, role: string }} = {
    'taxation-services': {
        quote: "AFCO's tax team is unparalleled. Their strategic planning saved us significantly, and their handling of our compliance is flawless. A true partner in our financial success.",
        author: 'Faqir Hussain Sethi',
        role: 'Chairman, Ahmed Medical Complex',
    },
    'corporate-advisory': {
        quote: 'Navigating SECP regulations was a major hurdle for us. AFCO provided clear, expert guidance that made the entire process seamless. Their corporate advisory is top-notch.',
        author: 'Sidra Ali Shah',
        role: 'Director & CEO, Get Books',
    }
};


export default function ServiceDetailPage({ params: { slug } }: { params: { slug: string } }) {
  const service = servicesData.find(s => s.id === slug);

  if (!service) {
    notFound();
  }

  const testimonial = testimonials[service.id];

  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main className="flex flex-col">
        {/* Header Section */}
        <section className="relative py-48 md:py-56 text-center bg-grid-white/[0.05]">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
          <div className="container mx-auto px-4 relative z-10 opacity-0 animate-fade-in-up">
            <div className="inline-block bg-primary/10 text-primary p-4 rounded-xl border border-primary/20 mb-6">
                 <service.icon className="h-12 w-12" />
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-white">{service.title}</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>{service.tagline}</p>
          </div>
        </section>

        <div className="container mx-auto px-4 pt-16 sm:pt-24 pb-20 sm:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-16">
                    {/* Sub-services */}
                    <section>
                        <h2 className="text-4xl font-headline font-bold text-primary mb-6">What We Offer</h2>
                        <div className="grid sm:grid-cols-2 gap-6">
                            {service.details.map((detail, index) => (
                                <div key={detail.title} className="bg-white/5 p-4 rounded-lg flex items-start gap-4 transition-all duration-300 hover:bg-white/10 hover:scale-105 opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms`}}>
                                    <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-bold text-white text-lg">{detail.title}</h3>
                                        <p className="text-gray-400 text-sm">{detail.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    {/* Benefits */}
                    <section>
                        <h2 className="text-3xl font-headline font-bold text-primary mb-6">Why It Matters</h2>
                        <ul className="space-y-4">
                            {service.benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-4 bg-white/5 p-4 rounded-lg opacity-0 animate-fade-in-up" style={{ animationDelay: `${300 + index * 100}ms` }}>
                                    <Star className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                                    <p className="text-gray-300 text-lg">{benefit}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
                {/* Sidebar with CTA and Testimonial */}
                <aside className="lg:sticky lg:top-24 self-start space-y-8">
                    <Card className="bg-primary/10 border-primary/20 text-center transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
                        <CardHeader>
                            <CardTitle className="text-2xl font-headline font-bold text-white">Ready to Get Started?</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-gray-300 mb-6">Let our experts handle the complexity, so you can focus on your business.</p>
                             <Button asChild size="lg" className="btn-pulse-rounded w-full">
                                 <Link href="/contact">Schedule a Consultation</Link>
                             </Button>
                        </CardContent>
                    </Card>

                    {testimonial && (
                        <Card className="bg-white/5 border-white/10">
                            <CardHeader>
                               <CardTitle className="text-xl font-headline font-bold text-accent">Client Success Story</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="italic text-gray-300">"{testimonial.quote}"</p>
                                <p className="font-bold text-right mt-4 text-white">- {testimonial.author}</p>
                                <p className="text-sm text-right text-gray-400">{testimonial.role}</p>
                            </CardContent>
                        </Card>
                    )}

                    <div className="text-center">
                       <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                           <Link href="/services">← Back to All Services</Link>
                       </Button>
                   </div>
                </aside>
            </div>
        </div>
      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
