import { Linkedin, Facebook, Instagram, Download, Mail, Phone, Ellipsis } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

const XIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5">
        <title>X</title>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/>
    </svg>
);

const TikTokIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6"><title>TikTok</title><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.03-4.83-.95-6.43-2.98-1.55-1.99-2.26-4.52-2.09-7.08.03-.43.09-.86.18-1.28.1-.42.25-.84.41-1.25.16-.4.37-.8.59-1.18.22-.38.48-.76.76-1.12.28-.36.6-.72.95-1.07.34-.35.72-.68 1.12-1.01.39-.33.81-.64 1.25-.93.45-.29.92-.56 1.4-.81.49-.25.98-.48 1.49-.68.42-.17.85-.3 1.28-.4.43-.1.86-.17 1.29-.21.08-.01.15-.02.23-.02.43-.02.86-.03 1.29-.04.42-.01.84-.01 1.26-.02.4-.01.8-.01 1.19-.01v3.86c-.9.01-1.79.09-2.67.29-.41.1-.81.23-1.2.4-1.57.64-2.91 1.76-3.83 3.21-.49.74-.82 1.57-.99 2.44-.02.09-.04.19-.05.28-.01.07-.01.15-.02.22-.09.58-.12 1.17-.1 1.75.02.6.1 1.2.24 1.79.13.58.33 1.15.59 1.7.27.55.6 1.08.99 1.57.39.49.83.93 1.33 1.32.5.38 1.05.7 1.64.94.59.24 1.21.41 1.83.51.62.1 1.25.13 1.87.11.66-.02 1.32-.13 1.96-.32.64-.19 1.26-.47 1.84-.82.59-.35 1.14-.78 1.64-1.28.5-.5.94-1.06 1.32-1.68.34-.57.61-1.2.79-1.85.19-.65.29-1.33.3-2.01.01-.68-.01-1.36-.08-2.03-.07-.67-.18-1.33-.35-1.98-.17-.65-.39-1.28-.68-1.9-.29-.61-.63-1.2-1.02-1.75-.39-.55-.84-1.05-1.35-1.5-.51-.45-1.06-.85-1.65-1.19-.59-.34-1.22-.6-1.87-.79-.65-.18-1.32-.28-1.99-.31v-3.86c.11.01.22.01.33.01.09.01.18.01.28.01z"></path></svg>
);

const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6"><title>WhatsApp</title><path d="M12.04 2.004c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.77 3.05 1.18 4.79 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15c-1.5 0-2.96-.39-4.29-1.13L3.81 20.2l1.2-3.94c-.85-1.38-1.32-2.97-1.32-4.63 0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.24 8.24zm4.52-6.14c-.25-.12-1.47-.72-1.7-.82-.22-.1-.38-.12-.54.12-.16.25-.64.82-.79.98-.15.16-.3.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.1-.51.11-.11.25-.29.38-.43s.16-.25.24-.42c.08-.17.04-.31-.02-.43s-.54-1.29-.74-1.77c-.2-.48-.4-.41-.54-.42-.14-.01-.3 0-.46 0-.16 0-.42.06-.64.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.12.16 1.76 2.68 4.28 3.77.6.26 1.08.42 1.45.53.64.2 1.22.17 1.69.1.5-.08 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>
);


const SideInfoPanel = () => {
  return (
    <div
      title="Company Info & Contact"
      className={cn(
        'group absolute left-0 top-1/2 z-40 -translate-y-1/2', // z-40 to be below navbar (z-50)
        'hidden md:flex', // Hidden on mobile
        'bg-black/70 backdrop-blur-md text-primary-foreground',
        'w-12 hover:w-64', // Initial and hover width
        'h-auto py-8', // Auto height with padding
        'rounded-r-lg shadow-2xl',
        'transition-all duration-300 ease-in-out',
        'overflow-hidden'
      )}
    >
      <div className="flex h-full w-full flex-col items-center justify-center">
        {/* Collapsed State Icon */}
        <div
          className={cn(
            'absolute left-3 top-1/2 -translate-y-1/2',
            'transition-opacity duration-200',
            'group-hover:opacity-0 group-hover:invisible'
          )}
        >
          <div className="relative">
            <Ellipsis className="h-6 w-6 text-primary" />
            <div className="absolute inset-0 rounded-full animate-attention-pulse" />
          </div>
        </div>

        {/* Expanded State Content */}
        <div
          className={cn(
            'flex h-full w-[232px] flex-col justify-center gap-4',
            'opacity-0 invisible group-hover:opacity-100 group-hover:visible', // Fade in/out
            'transition-all duration-300 delay-150'
          )}
        >
          {/* Socials */}
          <div className="flex flex-col items-start gap-3 px-4">
             <h4 className="text-base font-semibold text-primary">Follow Us</h4>
             <div className="flex w-full justify-start items-center flex-wrap gap-4 pt-1">
                <Link href="https://www.linkedin.com/company/106120612/admin/dashboard/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Linkedin className="h-6 w-6" /></Link>
                <Link href="https://www.facebook.com/afcollp/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Facebook className="h-6 w-6" /></Link>
                <Link href="https://api.whatsapp.com/send/?phone=92516124100&text=Greetings%2C+and+thank+you+for+contacting+Asif+Farid+and+Company+LLP.+How+may+we+assist+you+today%3F%0A%0AKindly+share+your+inquiry+and+one+of+our+experts+will+respond+promptly+during+our+business+hours%2C+messages+received+in+off+hours+will+be+responded+on+next+working+day.+%0A%0AWe+are+committed+to+providing+you+with+exceptional+support.&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <WhatsAppIcon />
                </Link>
                <Link href="https://x.com/asif_afco?lang=en" target="_blank" rel="noopener noreferrer" aria-label="X" className="p-2 rounded-full hover:bg-white/10 transition-colors"><XIcon /></Link>
                <Link href="https://www.instagram.com/afco.isb/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Instagram className="h-6 w-6" /></Link>
                <Link href="https://www.tiktok.com/@afco.isb" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="p-2 rounded-full hover:bg-white/10 transition-colors">
                  <TikTokIcon />
                </Link>
             </div>
          </div>
          
          <Separator className="bg-white/20" />

          {/* Profile Download */}
          <div className="flex flex-col gap-3 px-4">
             <a href="/AFCO-LLP-Company-Profile-Updated.pdf" download className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-all p-2 -m-2 rounded-md hover:bg-white/10 hover:scale-105">
                <Download className="h-5 w-5 shrink-0"/>
                <span>Company Profile</span>
             </a>
          </div>

          <Separator className="bg-white/20" />

          {/* Contact Info */}
          <div className="flex flex-col gap-3 px-4 text-xs">
              <a href="mailto:info@afcollp.com" className="flex items-center gap-3 hover:underline">
                 <Mail className="h-4 w-4 shrink-0 text-primary"/>
                 <span>info@afcollp.com</span>
              </a>
               <a href="tel:+92516124100" className="flex items-center gap-3 hover:underline">
                 <Phone className="h-4 w-4 shrink-0 text-primary"/>
                 <span>+92-51-6124100</span>
              </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideInfoPanel;
