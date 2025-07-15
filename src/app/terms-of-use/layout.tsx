
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Read the Terms of Use for the Asif Farid & Company LLP (AFCO) website. Understand the conditions for using our site, our intellectual property rights, and limitations of liability.',
  openGraph: {
    title: 'Terms of Use | AFCO LLP',
    description: "Review our website's terms and conditions before engaging with our content and services.",
    url: '/terms-of-use',
  },
   alternates: {
    canonical: '/terms-of-use',
  },
};

export default function TermsOfUseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
