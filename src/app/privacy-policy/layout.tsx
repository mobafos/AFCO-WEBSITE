
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Understand how Asif Farid & Company LLP (AFCO) collects, uses, and protects your personal and technical data. Your privacy is our priority.',
  openGraph: {
    title: 'Privacy Policy | AFCO LLP',
    description: "Review our data handling practices, your privacy rights, and our commitment to protecting your information.",
    url: '/privacy-policy',
  },
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
