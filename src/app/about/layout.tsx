
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About AFCO LLP | Our Legacy, Mission, and Team',
  description: 'Discover the story behind Asif Farid & Company LLP. Learn about our founding principles, our journey since 1998, and the expert team dedicated to your success.',
  openGraph: {
    title: 'About AFCO LLP | Trusted Advisors Since 1998',
    description: 'Explore our history, meet our leadership, and understand why over 5000+ clients trust AFCO for their tax, legal, and corporate needs.',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
