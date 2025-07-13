'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Phone, MapPin, Database, Handshake, ExternalLink, RefreshCw, Cookie, UserCheck, Users } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

const Footer = dynamic(() => import('@/components/Footer'));

const FADE_UP_VARIANT = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Section = ({ title, icon: Icon, children }: { title: string, icon: React.ElementType, children: React.ReactNode }) => (
    <motion.div 
        className="mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={FADE_UP_VARIANT}
    >
        <h2 className="flex items-center gap-3 text-3xl font-headline font-bold text-primary mb-4">
            <Icon className="h-8 w-8" />
            <span>{title}</span>
        </h2>
        <div className="pl-12 space-y-4 text-gray-300 leading-relaxed">
            {children}
        </div>
    </motion.div>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        <section className="relative pt-36 pb-16 md:pt-44 text-center overflow-hidden bg-grid-white/[0.05]">
           <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
           <div className="container mx-auto px-4 relative z-10">
              <motion.div variants={FADE_UP_VARIANT} initial="hidden" animate="visible">
                <ShieldCheck className="h-16 w-16 mx-auto text-primary mb-6" />
                <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-4">Privacy Policy</h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                    At Asif Farid & Company LLP (AFCO), your privacy is our priority.
                </p>
              </motion.div>
           </div>
        </section>

        <section className="pt-16 sm:pt-20 pb-20 sm:pb-28">
          <div className="container mx-auto px-4 max-w-4xl">
              <motion.p 
                className="text-lg text-center text-gray-300 mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={FADE_UP_VARIANT}
              >
                This Privacy Policy explains how we collect, use, protect, and share your information when you visit our website or engage with our services. By using our site, you consent to the practices outlined below.
              </motion.p>

              <Section title="What Information We Collect" icon={Database}>
                <p>We collect two types of information:</p>
                <h3 className="text-xl font-headline text-accent font-bold pt-4">Personal Information</h3>
                <p>Provided voluntarily through forms or contact pages:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Full name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Company or organization</li>
                    <li>Service-related queries or messages</li>
                </ul>
                <h3 className="text-xl font-headline text-accent font-bold pt-4">Technical & Usage Data</h3>
                <p>Collected automatically via cookies and analytics tools:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>IP address</li>
                    <li>Browser type and version</li>
                    <li>Device and operating system</li>
                    <li>Pages viewed, duration, and referring site</li>
                </ul>
              </Section>

              <Section title="How We Use Your Information" icon={Handshake}>
                <p>We use your information to:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Respond to your inquiries or service requests</li>
                    <li>Provide legal, tax, and corporate consultancy support</li>
                    <li>Improve website functionality and user experience</li>
                    <li>Share relevant updates, resources, and service announcements (only with your consent)</li>
                    <li>Comply with applicable legal or regulatory requirements</li>
                </ul>
              </Section>

              <Section title="Data Protection & Security" icon={ShieldCheck}>
                <p>We implement industry-standard security practices, including encrypted communication and secure data storage protocols. While we do our best to protect your information, no digital transmission is ever fully secure. You use our site at your own risk.</p>
              </Section>

              <Section title="Sharing of Information" icon={Users}>
                <p>AFCO does not sell, rent, or misuse your personal information. We may share your data only with:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Verified third-party service providers (e.g., for analytics or hosting)</li>
                    <li>Legal or regulatory authorities if required by law</li>
                </ul>
                <p>We ensure all third parties follow strict confidentiality and data handling practices.</p>
              </Section>
              
              <Section title="Your Privacy Rights" icon={UserCheck}>
                <p>You are entitled to:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Access or correct your personal data</li>
                    <li>Request data deletion</li>
                    <li>Withdraw consent for communication at any time</li>
                </ul>
                <p className="pt-2">To exercise these rights, please email us at <a href="mailto:info@afcollp.com" className="text-accent hover:underline">info@afcollp.com</a>.</p>
              </Section>

              <Section title="Cookies & Tracking Technologies" icon={Cookie}>
                <p>We use cookies to:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Remember your preferences</li>
                    <li>Monitor site traffic and performance</li>
                    <li>Provide a more personalized experience</li>
                </ul>
                <p>You may disable cookies via your browser settings, but some features may not function properly.</p>
              </Section>

              <Section title="External Links" icon={ExternalLink}>
                <p>Our website may include links to third-party sites (e.g., SECP, SMEDA, LinkedIn). We are not responsible for their privacy policies or practices. Please review their terms before sharing any information.</p>
              </Section>

              <Section title="Changes to This Policy" icon={RefreshCw}>
                 <p>AFCO may revise this Privacy Policy periodically to reflect new laws, technologies, or business practices. Updates will be posted here with a revised effective date.</p>
              </Section>

              <Section title="Contact Us" icon={Mail}>
                 <p>For questions, feedback, or concerns regarding your data or this policy:</p>
                 <Card className="mt-4 bg-white/5 border-white/10 p-6 space-y-3 text-white">
                     <p className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span><strong>Asif Farid & Company LLP (AFCO)</strong><br/>Office No. 10, 2nd Floor, Awan Plaza, G - 8 Markaz, Islamabad - Pakistan.</span>
                    </p>
                    <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" /><span><a href="mailto:info@afcollp.com" className="hover:underline">info@afcollp.com</a></span></p>
                    <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /><span><a href="tel:+92516124100" className="hover:underline">+92-51-6124100</a></span></p>
                 </Card>
              </Section>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
