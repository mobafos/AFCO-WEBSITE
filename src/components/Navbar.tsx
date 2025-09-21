
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Menu,
  Home,
  Briefcase,
  Info,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { servicesData } from '@/lib/servicesData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// Icons for social links in the drawer footer
const TikTokIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className="h-6 w-6">
      <title>TikTok</title>
      <path d="M232 64.006a72.08 72.08 0 0 1-47.3-17.7A71.52 71.52 0 0 1 160 6.006a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v144a24 24 0 1 1-24-24 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8 72 72 0 1 0 72 72v-70.1a103.7 103.7 0 0 0 40 10.1 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8Z"/>
    </svg>
);
const XSocialIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6">
        <title>X</title>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/>
    </svg>
);

const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6 w-6">
    <title>WhatsApp</title>
    <path d="M12.04 2.004c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.77 3.05 1.18 4.79 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15c-1.5 0-2.96-.39-4.29-1.13L3.81 20.2l1.2-3.94c-.85-1.38-1.32-2.97-1.32-4.63 0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.24 8.24zm4.52-6.14c-.25-.12-1.47-.72-1.7-.82-.22-.1-.38-.12-.54.12-.16.25-.64.82-.79.98-.15.16-.3.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.1-.51.11-.11.25-.29.38-.43s.16-.25.24-.42c.08-.17.04-.31-.02-.43s-.54-1.29-.74-1.77c-.2-.48-.4-.41-.54-.42-.14-.01-.3 0-.46 0-.16 0-.42.06-.64.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.12.16 1.76 2.68 4.28 3.77.6.26 1.08.42 1.45.53.64.2 1.22.17 1.69.1.5-.08 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/>
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openServiceMenu, setOpenServiceMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/services', label: 'Services', icon: Briefcase },
    { href: '/about', label: 'About', icon: Info },
    { href: '/contact', label: 'Contact', icon: Mail },
  ];

  const socialLinks = [
    { href: 'https://www.linkedin.com/company/106120612/admin/dashboard/', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://www.tiktok.com/@afco.isb', icon: TikTokIcon, label: 'TikTok' },
    { href: 'https://www.instagram.com/afco.isb/', icon: Instagram, label: 'Instagram' },
    { href: 'https://www.facebook.com/afcollp/', icon: Facebook, label: 'Facebook' },
    { href: 'https://www.x.com/afcollp', icon: XSocialIcon, label: 'X' },
     { href: 'https://api.whatsapp.com/send/?phone=92516124100', icon: WhatsAppIcon, label: 'WhatsApp' },
  ];


  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
      isScrolled ? "pt-2" : "pt-0"
    )}>
      <div className={cn(
          "container mx-auto flex items-center justify-between transition-all duration-300 ease-in-out",
          isScrolled
            ? "bg-background/80 backdrop-blur-md shadow-md rounded-full px-4 py-1"
            : "bg-transparent px-6 md:px-8 lg:px-16"
      )}>
        {/* Left Side: Logo */}
        <div className="flex-1 flex justify-start">
            <Link href="/" className={cn("cursor-pointer", isScrolled && 'ml-11')}>
              <Image
                src={isScrolled ? "https://i.postimg.cc/9Qhjf3zC/Untitled-design-1.png" : "https://i.ibb.co/VYXPZ921/Untitled-design.png"}
                alt="AFCO Logo"
                width={isScrolled ? 70 : 110}
                height={isScrolled ? 70 : 110}
                priority
                className="transition-all duration-300"
              />
            </Link>
        </div>

        {/* Center: Nav links */}
        <nav className="hidden lg:flex justify-center">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.href === '/services' ? (
                     <DropdownMenu open={openServiceMenu} onOpenChange={setOpenServiceMenu}>
                        <div 
                          onMouseEnter={() => setOpenServiceMenu(true)}
                          onMouseLeave={() => setOpenServiceMenu(false)}
                          className="relative"
                        >
                            <DropdownMenuTrigger asChild>
                               <Link href="/services" className={cn(
                                "animated-gradient-underline flex items-center gap-1 text-base font-bold transition-all duration-300 ease-in-out hover:scale-110 hover:text-primary",
                                isScrolled ? "text-[#2E2E2E]" : "text-white"
                              )}>
                                {link.label}
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={cn("h-4 w-4 transition-transform duration-200", openServiceMenu && "rotate-180")}><path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path></svg>
                              </Link>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              className={cn(
                                "backdrop-blur-md p-1",
                                isScrolled
                                  ? "bg-popover/90"
                                  : "bg-dark-navy/90 border-white/20 text-white"
                              )}
                            >
                              <DropdownMenuItem asChild className="cursor-pointer font-bold">
                                <Link href="/services">All Services</Link>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {servicesData.map((service) => (
                                <DropdownMenuItem
                                  key={service.id}
                                  asChild
                                  className={cn(
                                    "cursor-pointer transition-all duration-300 ease-in-out",
                                    "focus:outline-none",
                                    "hover:bg-gradient-to-r hover:from-lime-green hover:to-teal-green hover:!text-primary-foreground hover:scale-105 hover:shadow-xl hover:shadow-primary/20",
                                    "focus:bg-gradient-to-r focus:from-lime-green focus:to-teal-green focus:!text-primary-foreground focus:scale-105 focus:shadow-xl focus:shadow-primary/20"
                                  )}
                                >
                                  <Link href={`/services/${service.id}`}>
                                    {service.title}
                                  </Link>
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                        </div>
                    </DropdownMenu>
                  ) : (
                    <Link href={link.href} className={cn(
                      "animated-gradient-underline inline-block text-base font-bold transition-all duration-300 ease-in-out hover:scale-110 hover:text-primary",
                      isScrolled ? "text-[#2E2E2E]" : "text-white"
                    )}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
        </nav>


        {/* Right Side: CTA Button and Mobile Menu */}
        <div className="flex-1 flex items-center justify-end gap-2">
            <Link href="/contact" className={cn("hidden lg:inline-flex", isScrolled && "mr-8")}>
              <Button
                size={isScrolled ? "default" : "lg"}
                variant="default"
                className={cn(
                  "font-bold text-sm transition-all duration-300 ease-in-out",
                  "hover:scale-110 hover:bg-primary hover:shadow-[0_0_15px_5px_hsl(var(--primary)/0.4)]"
                )}
              >
                Book A Consultation
              </Button>
            </Link>
            
            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className={cn("transition-colors", isScrolled ? "text-foreground hover:bg-accent/10" : "text-white hover:bg-white/20")}>
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent className="p-0 border-0 bg-gradient-to-b from-lime-green to-teal-green text-white data-[state=open]:animate-in data-[state=open]:fade-in data-[state=closed]:animate-out data-[state=closed]:fade-out">
                    <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                    <div className="flex flex-col h-full">
                        <div className="flex justify-between items-center p-6 mb-2 flex-shrink-0">
                            <SheetClose asChild>
                                <Link href="/">
                                    <Image
                                        src="https://i.ibb.co/VYXPZ921/Untitled-design.png"
                                        alt="AFCO Logo White"
                                        width={100}
                                        height={100}
                                    />
                                </Link>
                            </SheetClose>
                            <SheetClose asChild>
                                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full text-white hover:bg-white/20">
                                    <XIcon />
                                    <span className="sr-only">Close</span>
                                </Button>
                            </SheetClose>
                        </div>
                        
                        <div className="flex-grow overflow-y-auto px-6 py-4">
                            <nav>
                                <ul className="flex flex-col w-full space-y-4">
                                    {navLinks.map((link, index) => (
                                        <li key={link.label} className="w-full">
                                            {link.label === 'Services' ? (
                                                <Accordion type="single" collapsible className="w-full">
                                                    <AccordionItem value="services" className="border-b-0">
                                                        <AccordionTrigger className="w-full justify-center text-3xl font-bold py-2 hover:no-underline [&[data-state=open]>svg]:text-primary">
                                                            <span className="flex items-center gap-3">
                                                                {link.label}
                                                            </span>
                                                        </AccordionTrigger>
                                                        <AccordionContent className="pt-2 text-center">
                                                            <ul className="flex flex-col space-y-2">
                                                                <li>
                                                                    <SheetClose asChild>
                                                                        <Link href="/services" className="block rounded-md p-2 text-base font-medium text-white/80 hover:bg-white/10 hover:text-white">
                                                                            All Services
                                                                        </Link>
                                                                    </SheetClose>
                                                                </li>
                                                                {servicesData.map(service => (
                                                                    <li key={service.id}>
                                                                        <SheetClose asChild>
                                                                            <Link href={`/services/${service.id}`} className="block rounded-md p-2 text-base font-medium text-white/80 hover:bg-white/10 hover:text-white">
                                                                                {service.title}
                                                                            </Link>
                                                                        </SheetClose>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                </Accordion>
                                            ) : (
                                                <SheetClose asChild>
                                                    <Link href={link.href} className="block text-3xl font-bold py-2 rounded-lg transition-all duration-200 hover:bg-white/10 hover:scale-105">
                                                        {link.label}
                                                    </Link>
                                                </SheetClose>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>

                        <div className="p-6 mt-auto flex flex-col items-center gap-6 flex-shrink-0">
                            <SheetClose asChild>
                                <Link href="/contact" className="w-full max-w-sm">
                                    <Button className="btn-pulse-rounded w-full h-auto py-3 bg-primary text-primary-foreground font-bold text-lg rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:bg-primary hover:shadow-[0_0_20px_5px_hsl(var(--primary)/0.5)]">
                                        Book a Consultation
                                    </Button>
                                </Link>
                            </SheetClose>

                            <div className="flex justify-center items-center gap-4">
                                {socialLinks.map((link) => (
                                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-primary transition-colors hover:scale-110">
                                        <link.icon />
                                        <span className="sr-only">{link.label}</span>
                                    </a>
                                ))}
                            </div>
                            <div className="text-center text-sm">
                                <a href="mailto:info@afcollp.com" className="block hover:underline">info@afcollp.com</a>
                                <a href="tel:+92516124100" className="block hover:underline">+92-51-6124100</a>
                            </div>
                        </div>
                    </div>
                </SheetContent>
              </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
