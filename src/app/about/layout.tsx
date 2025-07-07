
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AFCO LLP | Leading Tax Advisors & Legal Consultancy in Pakistan',
  description: 'Discover why AFCO is a trusted tax firm since 1998. Learn about our legacy in legal and corporate advisory, our mission, and our expert team.',
  openGraph: {
    title: 'About AFCO LLP | Trusted Tax Firm Since 1998',
    description: 'Explore our history, meet our leadership, and understand why over 5000+ clients trust AFCO for their tax, legal, and corporate needs in Pakistan.',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
