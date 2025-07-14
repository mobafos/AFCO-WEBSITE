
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
  title: 'Home - AFCO LLP',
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
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
