
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Merriweather, Dancing_Script } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  variable: '--font-merriweather',
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  variable: '--font-dancing-script',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.afcollp.com'),
  title: {
    default: 'Home - AFCO LLP | Tax, Corporate & Legal Advisors',
    template: '%s - AFCO LLP',
  },
  description: 'Expert tax, corporate, and legal advisory services in Pakistan. Trusted by over 5000+ clients since 1998 for compliance, strategy, and growth.',
  openGraph: {
    title: 'Asif Farid & Co. LLP | Tax | Corporate & Legal Consultants',
    description: 'Expert tax, corporate, and legal advisory services in Pakistan. Trusted by over 5000+ clients since 1998 for compliance, strategy, and growth.',
    images: [
      {
        url: 'https://i.ibb.co/VYXPZ921/Untitled-design.png',
        width: 1200,
        height: 630,
        alt: 'Asif Farid & Co. LLP Logo',
      },
    ],
    type: 'website',
    url: '/',
    siteName: 'AFCO LLP',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Asif Farid & Co. LLP | Tax | Corporate & Legal Consultants',
    description: 'Expert tax, corporate, and legal advisory services in Pakistan.',
    images: ['https://i.ibb.co/VYXPZ921/Untitled-design.png'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Asif Farid & Company LLP (AFCO)',
    url: 'https://www.afcollp.com',
    logo: 'https://i.ibb.co/VYXPZ921/Untitled-design.png',
    telephone: '+92-51-6124100',
    email: 'info@afcollp.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office No. 10, 2nd Floor, Awan Plaza, G - 8 Markaz',
      addressLocality: 'Islamabad',
      addressCountry: 'PK',
    },
    sameAs: [
      'https://www.facebook.com/afcollp/',
      'https://www.x.com/afcollp',
      'https://www.linkedin.com/company/106120612/',
      'https://www.instagram.com/afco.isb/',
      'https://www.tiktok.com/@afco.isb'
    ],
    potentialAction: [
      {
        '@type': 'SearchAction',
        target: 'https://www.afcollp.com/services?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    ],
    hasOffer: {
        "@type": "Offer",
        "itemOffered": [
          { "@type": "Service", "name": "Taxation Services", "url": "https://www.afcollp.com/services/taxation-services" },
          { "@type": "Service", "name": "Corporate Advisory", "url": "https://www.afcollp.com/services/corporate-advisory" },
          { "@type": "Service", "name": "Trainings & Courses", "url": "https://www.afcollp.com/services/trainings-courses" }
        ]
    }
  };


  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable} ${dancingScript.variable}`}>
      <head>
          <link rel="icon" href="https://i.postimg.cc/nzcFPtFL/292442625-410001657817455-3781671294845774051-n-Edited.png" />
          <link rel="preload" href={inter.style.fontFamily} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href={merriweather.style.fontFamily} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preload" href={dancingScript.style.fontFamily} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="preconnect" href="https://videos.pexels.com" />
          <link rel="preconnect" href="https://images.pexels.com" />
          <link rel="preconnect" href="https://images.unsplash.com" />
          <link rel="preconnect" href="https://i.ibb.co" />
          <link rel="preconnect" href="https://i.postimg.cc" />
          <link rel="preconnect" href="https://scontent.fisb12-1.fna.fbcdn.net" />
          <link rel="preconnect" href="https://cdn.leonardo.ai" />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
