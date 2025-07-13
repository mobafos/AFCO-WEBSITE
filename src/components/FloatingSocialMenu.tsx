
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Linkedin, Facebook, Instagram, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

// Reusing icons from SideInfoPanel for consistency
const XIcon = () => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6">
    <title>X</title>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className="h-6 w-6">
    <path d="M232 64.006a72.08 72.08 0 0 1-47.3-17.7A71.52 71.52 0 0 1 160 6.006a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v144a24 24 0 1 1-24-24 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8 72 72 0 1 0 72 72v-70.1a103.7 103.7 0 0 0 40 10.1 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8Z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6">
    <title>WhatsApp</title>
    <path d="M12.04 2.004c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.77 3.05 1.18 4.79 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15c-1.5 0-2.96-.39-4.29-1.13L3.81 20.2l1.2-3.94c-.85-1.38-1.32-2.97-1.32-4.63 0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.24 8.24zm4.52-6.14c-.25-.12-1.47-.72-1.7-.82-.22-.1-.38-.12-.54.12-.16.25-.64.82-.79.98-.15.16-.3.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.1-.51.11-.11.25-.29.38-.43s.16-.25.24-.42c.08-.17.04-.31-.02-.43s-.54-1.29-.74-1.77c-.2-.48-.4-.41-.54-.42-.14-.01-.3 0-.46 0-.16 0-.42.06-.64.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.12.16 1.76 2.68 4.28 3.77.6.26 1.08.42 1.45.53.64.2 1.22.17 1.69.1.5-.08 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/>
  </svg>
);

const ShareIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-8 w-8">
        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3.004 3.004 0 0 0 0-1.39l7.02-4.11a3 3 0 1 0-.97-1.68L7.94 9.63a3 3 0 1 0 0 4.73l7.11 4.18a3 3 0 1 0 2.95-2.46Z"/>
    </svg>
);

const socialLinks = [
  {
    href: 'https://drive.google.com/file/d/1sxAL2w0AUmQiDlaIaQuNhXh5yUlf74Yb/view?usp=drive_link',
    icon: FileText,
    label: 'Company Profile',
  },
  {
    href: 'https://api.whatsapp.com/send/?phone=92516124100&text=Greetings%2C+and+thank+you+for+contacting+Asif+Farid+and+Company+LLP.+How+may+we+assist+you+today%3F%0A%0AKindly+share+your+inquiry+and+one+of+our+experts+will+respond+promptly+during+our+business+hours%2C+messages+received+in+off+hours+will+be+responded+on+next+working+day.+%0A%0AWe+are+committed+to+providing+you+with+exceptional+support.&type=phone_number&app_absent=0',
    icon: WhatsAppIcon,
    label: 'WhatsApp',
  },
  {
    href: 'https://www.facebook.com/afcollp/',
    icon: Facebook,
    label: 'Facebook',
  },
  {
    href: 'https://www.instagram.com/afco.isb/',
    icon: Instagram,
    label: 'Instagram',
  },
  {
    href: 'https://www.tiktok.com/@afco.isb',
    icon: TikTokIcon,
    label: 'TikTok',
  },
  {
    href: 'https://www.linkedin.com/company/106120612/admin/dashboard/',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'https://x.com/asif_afco?lang=en',
    icon: XIcon,
    label: 'X',
  },
];

const FloatingSocialMenu: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-50 transition-opacity duration-300',
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="group relative flex flex-col items-center">
        {/* Expanded Menu */}
        <div
          className="absolute bottom-full mb-4 flex flex-col items-center gap-3 transition-all duration-300 ease-in-out"
        >
          {socialLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-full bg-background text-accent shadow-lg transition-all duration-300 ease-in-out hover:bg-primary hover:text-primary-foreground hover:scale-110',
                'transform opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100'
              )}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <link.icon className="h-6 w-6" />
            </Link>
          ))}
        </div>

        {/* Trigger Button */}
        <button
          aria-label="Toggle social menu"
          className={cn(
            'sh02 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 ease-in-out',
            'group-hover:scale-105 group-hover:shadow-[0_0_20px_5px_hsl(var(--primary)/0.5)]'
          )}
        >
          <ShareIcon />
        </button>
      </div>
    </div>
  );
};

export default FloatingSocialMenu;
