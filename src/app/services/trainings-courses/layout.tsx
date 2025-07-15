
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trainings & Courses',
  description: 'Nationwide training programs in Taxation, Compliance, and Corporate Services. Empowering professionals across Pakistan with expert-led workshops and webinars.',
  openGraph: {
    title: 'AFCO Trainings | Taxation, E-Filing & Corporate Workshops',
    description: "Join AFCO's nationally recognized training programs. We collaborate with SMEDA, USAID, and leading Chambers to deliver excellence.",
    url: '/services/trainings-courses',
  },
   alternates: {
    canonical: '/services/trainings-courses',
  },
};

export default function TrainingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
