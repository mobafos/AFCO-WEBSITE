
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AFCO | Trusted Tax, Legal & Corporate Advisors',
  description: 'Discover the legacy of AFCO, a leading advisory firm in Pakistan since 1998. Learn about our history, mission, expert team, and why 5,000+ clients trust us.',
  openGraph: {
    title: 'About AFCO | Trusted Tax, Legal & Corporate Advisors',
    description: 'Explore our history, meet our leadership, and understand why over 5,000+ clients trust AFCO for their tax, legal, and corporate needs in Pakistan.',
    url: '/about',
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
