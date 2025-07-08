
'use client';

import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { motion } from 'framer-motion';
import { FileText, Info, CheckSquare, Verified, Copyright, AlertTriangle, ClipboardCheck, ExternalLink, ShieldAlert, Lock, RefreshCw, Gavel, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import dynamic from 'next/dynamic';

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

export default function TermsOfUsePage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main>
        <section className="relative py-40 md:py-56 text-center overflow-hidden bg-grid-white/[0.05]">
           <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
           <div className="container mx-auto px-4 relative z-10">
              <motion.div variants={FADE_UP_VARIANT} initial="hidden" animate="visible">
                <FileText className="h-16 w-16 mx-auto text-primary mb-6" />
                <h1 className="text-5xl md:text-7xl font-headline font-bold text-white">Terms of Use</h1>
                <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                    Welcome to the official website of Asif Farid & Company LLP (AFCO).
                </p>
              </motion.div>
           </div>
        </section>

        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 max-w-4xl">
              <motion.p 
                className="text-lg text-center text-gray-300 mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={FADE_UP_VARIANT}
              >
                By accessing or using this website, you agree to comply with the terms and conditions outlined below. Please read them carefully before using our site. If you do not agree with these terms, you must not use our website.
              </motion.p>
              
              <Section title="About Us" icon={Info}>
                <p>This website is owned and operated by Asif Farid & Company LLP, a professional services firm based in Islamabad, Pakistan, providing legal, taxation, and corporate advisory solutions.</p>
              </Section>

              <Section title="Acceptance of Terms" icon={CheckSquare}>
                <p>By accessing this website (www.afcollp.com), you confirm that you understand, agree to, and are bound by these Terms of Use, along with our <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link>.</p>
              </Section>

              <Section title="Permitted Use" icon={Verified}>
                <p>You are granted a limited, non-exclusive, and non-transferable license to:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>View and use the content for personal or informational purposes</li>
                    <li>Submit inquiries, service requests, or forms directly to our team</li>
                </ul>
                <h3 className="text-xl font-headline text-accent font-bold pt-4">You agree not to:</h3>
                <ul className="list-disc list-inside space-y-2">
                    <li>Copy, modify, reproduce, or distribute website content without permission</li>
                    <li>Use the site for any unlawful, misleading, or harmful activity</li>
                    <li>Disrupt the functionality, security, or accessibility of the site</li>
                </ul>
              </Section>

              <Section title="Intellectual Property" icon={Copyright}>
                <p>All content—including text, images, graphics, icons, layouts, and branding—is the property of AFCO LLP or its licensors. Use of any materials without express written consent is strictly prohibited.</p>
              </Section>

              <Section title="No Professional Advice Disclaimer" icon={AlertTriangle}>
                <p>All information on this website is for general informational purposes only. It does not constitute legal, tax, or financial advice. For tailored professional guidance, please consult with our advisors directly.</p>
              </Section>

              <Section title="Accuracy of Information" icon={ClipboardCheck}>
                <p>We strive to ensure the information on our website is accurate and up-to-date. However, AFCO does not guarantee the completeness or accuracy of any content and reserves the right to update, correct, or remove content at any time.</p>
              </Section>

              <Section title="External Links" icon={ExternalLink}>
                <p>Our website may contain links to third-party sites (e.g., SECP, SMEDA, LinkedIn). These are provided for convenience only. We are not responsible for their content, privacy policies, or availability.</p>
              </Section>

              <Section title="Limitation of Liability" icon={ShieldAlert}>
                <p>AFCO LLP shall not be liable for any direct, indirect, incidental, or consequential damages arising from:</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Use or inability to use the website</li>
                    <li>Errors, omissions, or outdated content</li>
                    <li>Technical issues or unauthorized access</li>
                </ul>
                <p className="pt-2">Use of this website is at your own risk.</p>
              </Section>
              
              <Section title="Privacy & Cookies" icon={Lock}>
                <p>By using our site, you agree to our <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link>. We may collect data through cookies or forms to enhance user experience and service delivery. You can manage cookies through your browser settings.</p>
              </Section>

              <Section title="Modifications to Terms" icon={RefreshCw}>
                 <p>AFCO reserves the right to update or revise these Terms of Use at any time. Any changes will be posted on this page with an updated effective date. Continued use after updates constitutes your acceptance of the revised terms.</p>
              </Section>

              <Section title="Governing Law" icon={Gavel}>
                 <p>These Terms are governed by and construed in accordance with the laws of the Islamic Republic of Pakistan. Disputes shall be resolved under the exclusive jurisdiction of the courts in Islamabad.</p>
              </Section>

              <Section title="Contact Us" icon={Mail}>
                 <p>For questions regarding these Terms of Use, please contact:</p>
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
