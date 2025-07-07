
import type { Metadata } from 'next';

// This is a default layout, specific metadata is generated in the page.tsx
export const metadata: Metadata = {
  title: 'Our Services - AFCO LLP',
  description: 'Explore our complete range of taxation, legal, advisory, and consultancy services — trusted by 5000+ clients nationwide.',
};

export default function ServiceDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
