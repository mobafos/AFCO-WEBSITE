
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | AFCO LLP',
  description: 'Get in touch with AFCO for expert tax, legal, and corporate advisory. Contact our team in Islamabad for a consultation or send us a message directly.',
  openGraph: {
    title: 'Contact AFCO LLP | Schedule an Expert Consultation',
    description: 'Connect with our team of experts. We are here to support, guide, and grow with you. Schedule your consultation today.',
    url: '/contact',
  },
   alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
