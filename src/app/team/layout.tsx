
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Team - AFCO LLP',
  description: 'Meet the dedicated team of tax advisors, legal experts, and corporate consultants at AFCO LLP. Discover the people behind our success.',
  openGraph: {
    title: 'Meet the AFCO Team | Tax, Legal & Corporate Experts',
    description: 'Explore the profiles of our partners, associates, and support staff who drive excellence and client success at AFCO LLP.',
  },
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
