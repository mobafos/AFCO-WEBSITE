
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | AFCO LLP',
  description: 'Explore our complete range of taxation, legal, advisory, and consultancy services — trusted by 5000+ clients nationwide for compliance and growth.',
  openGraph: {
    title: 'Our Services | AFCO LLP',
    description: 'From taxation to compliance, AFCO delivers tailored legal, financial, and corporate solutions to help you grow with confidence.',
    url: '/services',
  },
   alternates: {
    canonical: '/services',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
