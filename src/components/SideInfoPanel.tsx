import { Linkedin, Facebook, Phone, Download, Mail, Ellipsis } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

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
          <Ellipsis className="h-6 w-6 text-primary animate-attention-pulse" />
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
             <div className="flex w-full justify-start gap-4 pt-1">
                <Link href="#" aria-label="LinkedIn" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Linkedin className="h-6 w-6" /></Link>
                <Link href="#" aria-label="Facebook" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Facebook className="h-6 w-6" /></Link>
                <Link href="#" aria-label="WhatsApp" className="p-2 rounded-full hover:bg-white/10 transition-colors"><Phone className="h-6 w-6" /></Link>
             </div>
          </div>
          
          <Separator className="bg-white/20" />

          {/* Profile Download */}
          <div className="flex flex-col gap-3 px-4">
             <a href="/company-profile.pdf" download className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-all p-2 -m-2 rounded-md hover:bg-white/10 hover:scale-105">
                <Download className="h-5 w-5 shrink-0"/>
                <span>Company Profile</span>
             </a>
          </div>

          <Separator className="bg-white/20" />

          {/* Contact Info */}
          <div className="flex flex-col gap-3 px-4 text-xs">
              <a href="mailto:contact@afco.com" className="flex items-center gap-3 hover:underline">
                 <Mail className="h-4 w-4 shrink-0 text-primary"/>
                 <span>contact@afco.com</span>
              </a>
               <a href="tel:+921234567890" className="flex items-center gap-3 hover:underline">
                 <Phone className="h-4 w-4 shrink-0 text-primary"/>
                 <span>+92 123 4567890</span>
              </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideInfoPanel;
