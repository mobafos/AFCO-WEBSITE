
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  FileText,
  Linkedin,
  Facebook,
  Instagram,
} from 'lucide-react';
import { Button } from './ui/button';
import { ContactForm } from './ContactForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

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


const exploreLinks = [
  { href: '#', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'Team' },
  { href: '#about', label: 'About' },
  { href: '#', label: 'News' },
  { href: '#contact', label: 'Contact' },
];

const servicesLinks = [
  { href: '#services', label: 'Taxation Services' },
  { href: '#services', label: 'Corporate & Legal Advisory' },
  { href: '#services', label: 'HR & Organizational Consulting' },
  { href: '#services', label: 'Financial & Accounting' },
  { href: '#services', label: 'Capacity Building & Trainings' },
];

const socialLinks = [
  { href: 'https://www.linkedin.com/company/106120612/admin/dashboard/', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.tiktok.com/@afco.isb', icon: TikTokIcon, label: 'TikTok' },
  { href: 'https://x.com/asif_afco?lang=en', icon: XIcon, label: 'X' },
  { href: 'https://www.facebook.com/afcollp/', icon: Facebook, label: 'Facebook' },
  { href: 'https://www.instagram.com/afco.isb/', icon: Instagram, label: 'Instagram' },
  { href: 'https://api.whatsapp.com/send/?phone=92516124100', icon: WhatsAppIcon, label: 'WhatsApp' },
];


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-footer-bg text-white font-body relative overflow-hidden">
      {/* Curved SVG Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block h-[150px] w-full"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-dark-navy"
          ></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-6 pt-32 pb-12">

        {/* Top Hero Row */}
        <div className="relative text-center mb-16 border-b border-white/10 pb-8">
            <p className="text-lg md:text-xl font-semibold tracking-wide text-gray-300">
                Empowering Businesses Since 1998 — 3000+ Clients. 500+ Cases. <span className="text-footer-accent-lime">One Trusted Name.</span>
            </p>
        </div>

        {/* Main Content Grid (Desktop) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
          {/* Column 1: Brand & Action */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Image src="https://i.ibb.co/VYXPZ921/Untitled-design.png" alt="AFCO Logo" width={100} height={100} />
            </Link>
            <p className="text-gray-300 leading-relaxed">
              Asif Farid & Company LLP (AFCO) — Pakistan’s trusted legal, tax, and corporate advisors building clarity, compliance, and client confidence since 1998.
            </p>
            <em className="text-gray-400 block">“Advice That Matters”</em>
            <Button asChild variant="outline" className="border-footer-accent-lime text-footer-accent-lime hover:bg-footer-accent-lime hover:text-footer-bg font-bold glow-on-hover">
               <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                 <FileText className="mr-2 h-4 w-4" />
                 View Company Profile
               </a>
            </Button>
          </div>
          
          {/* Column 2: Explore */}
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-bold text-footer-accent-teal">Explore</h3>
            <ul className="space-y-3">
              {exploreLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-footer-accent-lime transition-colors duration-300 animated-gradient-underline-footer">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-bold text-footer-accent-teal">Services</h3>
            <ul className="space-y-3">
              {servicesLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-footer-accent-lime transition-colors duration-300 animated-gradient-underline-footer">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4: Talk to Us */}
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-bold text-footer-accent-teal text-center md:text-left">Talk to Us</h3>
            <ContactForm />
          </div>
        </div>
        
        {/* Accordion Layout (Mobile) */}
        <div className="md:hidden">
            <div className="space-y-8">
                <div className="space-y-6 text-center">
                    <Link href="/" className="inline-block">
                        <Image src="https://i.ibb.co/VYXPZ921/Untitled-design.png" alt="AFCO Logo" width={100} height={100} />
                    </Link>
                    <p className="text-gray-300 leading-relaxed">
                        Asif Farid & Company LLP (AFCO) — Pakistan’s trusted legal, tax, and corporate advisors building clarity, compliance, and client confidence since 1998.
                    </p>
                    <em className="text-gray-400 block">“Advice That Matters”</em>
                     <Button asChild variant="outline" className="border-footer-accent-lime text-footer-accent-lime hover:bg-footer-accent-lime hover:text-footer-bg font-bold glow-on-hover">
                       <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                         <FileText className="mr-2 h-4 w-4" />
                         View Company Profile
                       </a>
                    </Button>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="explore">
                        <AccordionTrigger className="text-lg font-headline font-bold text-footer-accent-teal">Explore</AccordionTrigger>
                        <AccordionContent>
                             <ul className="space-y-3 pt-2">
                                {exploreLinks.map(link => (
                                    <li key={link.label}><Link href={link.href} className="hover:text-footer-accent-lime transition-colors duration-300 block py-1">{link.label}</Link></li>
                                ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="services">
                        <AccordionTrigger className="text-lg font-headline font-bold text-footer-accent-teal">Services</AccordionTrigger>
                        <AccordionContent>
                             <ul className="space-y-3 pt-2">
                                {servicesLinks.map(link => (
                                    <li key={link.label}><Link href={link.href} className="hover:text-footer-accent-lime transition-colors duration-300 block py-1">{link.label}</Link></li>
                                ))}
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="contact">
                        <AccordionTrigger className="text-lg font-headline font-bold text-footer-accent-teal">Contact Us</AccordionTrigger>
                        <AccordionContent>
                            <div className="pt-4">
                                <ContactForm />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </div>

        {/* Lower Section: Map & Socials */}
        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            {/* Map */}
            <div className="lg:col-span-3">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.554031697274!2d73.05382937552554!3d33.69530497329384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf7a9094017b%3A0x6a0f1c3a64731853!2sAsif%20Farid%20%26%20Co.%20LLP!5e0!3m2!1sen!2s!4v1720619028889!5m2!1sen!2s"
                    width="100%" 
                    height="300" 
                    style={{ border: 0, borderRadius: '14px', boxShadow: '0px 0px 20px rgba(127, 255, 0, 0.15)' }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AFCO Location Map"
                ></iframe>
            </div>
            {/* Contact Details & Socials */}
            <div className="lg:col-span-2 text-center lg:text-left space-y-6">
                 <h3 className="text-xl font-headline font-bold text-footer-accent-teal">Get In Touch</h3>
                <div className="space-y-3 text-gray-300">
                    <p className="flex items-center justify-center lg:justify-start gap-3"><MapPin className="h-5 w-5 text-footer-accent-lime" /><span>G-8 Markaz, Islamabad, Pakistan</span></p>
                    <p className="flex items-center justify-center lg:justify-start gap-3"><Phone className="h-5 w-5 text-footer-accent-lime" /><span>+92-51-6124100</span></p>
                    <p className="flex items-center justify-center lg:justify-start gap-3"><Mail className="h-5 w-5 text-footer-accent-lime" /><span>info@afcollp.com</span></p>
                    <p className="flex items-center justify-center lg:justify-start gap-3"><Clock className="h-5 w-5 text-footer-accent-lime" /><span>Mon-Sat: 10 AM – 6 PM</span></p>
                </div>
                 <div className="pt-4">
                    <h4 className="text-lg font-headline font-bold text-footer-accent-teal mb-4">Connect With Us</h4>
                     <div className="flex justify-center lg:justify-start items-center gap-4">
                        {socialLinks.map(link => (
                            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full text-white hover:bg-footer-accent-lime hover:text-footer-bg transition-all duration-300 scale-100 hover:scale-110">
                                <link.icon />
                                <span className="sr-only">{link.label}</span>
                            </a>
                        ))}
                    </div>
                 </div>
            </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-12 pt-8 border-t border-white/10 text-gray-400 text-sm">
          <p>&copy; {currentYear} Asif Farid & Company LLP. All Rights Reserved.</p>
          <p className="mt-2">
            <Link href="#" className="hover:text-footer-accent-lime transition-colors">Privacy Policy</Link>
            <span className="mx-2">|</span>
            <Link href="#" className="hover:text-footer-accent-lime transition-colors">Terms of Use</Link>
          </p>
        </div>
      </div>
      <style jsx>{`
        .glow-on-hover {
            transition: box-shadow 0.3s ease-in-out;
        }
        .glow-on-hover:hover {
            box-shadow: 0 0 15px 3px hsl(var(--footer-accent-lime-hsl) / 0.5);
        }
        .animated-gradient-underline-footer {
          position: relative;
          padding-bottom: 2px;
        }
        .animated-gradient-underline-footer::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, hsl(var(--footer-accent-lime-hsl)), hsl(var(--footer-accent-teal-hsl)));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease-out;
        }
        .animated-gradient-underline-footer:hover::after {
          transform: scaleX(1);
        }
        .fill-dark-navy {
          fill: #071019;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
