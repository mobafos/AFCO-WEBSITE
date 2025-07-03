'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from '@/components/ui/sheet';
import { Menu, Home, Briefcase, Users, Info, Newspaper, Mail, Linkedin, Facebook, Instagram, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

// Icons for social links in the drawer footer
const WhatsAppIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5"><title>WhatsApp</title><path d="M12.04 2.004c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.77 3.05 1.18 4.79 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15c-1.5 0-2.96-.39-4.29-1.13L3.81 20.2l1.2-3.94c-.85-1.38-1.32-2.97-1.32-4.63 0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.24 8.24zm4.52-6.14c-.25-.12-1.47-.72-1.7-.82-.22-.1-.38-.12-.54.12-.16.25-.64.82-.79.98-.15.16-.3.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.1-.51.11-.11.25-.29.38-.43s.16-.25.24-.42c.08-.17.04-.31-.02-.43s-.54-1.29-.74-1.77c-.2-.48-.4-.41-.54-.42-.14-.01-.3 0-.46 0-.16 0-.42.06-.64.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.12.16 1.76 2.68 4.28 3.77.6.26 1.08.42 1.45.53.64.2 1.22.17 1.69.1.5-.08 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>
);
const XSocialIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5">
        <title>X</title>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/>
    </svg>
);


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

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
    { href: '#', label: 'Home', icon: Home },
    { href: '#services', label: 'Services', icon: Briefcase },
    { href: '#', label: 'Team', icon: Users },
    { href: '#', label: 'About', icon: Info },
    { href: '#', label: 'News', icon: Newspaper },
    { href: '#contact', label: 'Contact', icon: Mail },
  ];

  const socialLinks = [
    { href: 'https://www.linkedin.com/company/106120612/admin/dashboard/', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://api.whatsapp.com/send/?phone=92516124100', icon: WhatsAppIcon, label: 'WhatsApp' },
    { href: 'https://www.instagram.com/afco.isb/', icon: Instagram, label: 'Instagram' },
    { href: 'https://www.facebook.com/afcollp/', icon: Facebook, label: 'Facebook' },
    { href: 'https://x.com/asif_afco?lang=en', icon: XSocialIcon, label: 'X' },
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
                  <Link href={link.href} className={cn(
                    "animated-gradient-underline inline-block text-base font-bold transition-all duration-300 ease-in-out hover:scale-110 hover:text-primary",
                    isScrolled ? "text-[#2E2E2E]" : "text-white"
                  )}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
        </nav>


        {/* Right Side: CTA Button and Mobile Menu */}
        <div className="flex-1 flex items-center justify-end">
            <Link href="#contact" className={cn("hidden lg:inline-flex", isScrolled && "mr-8")}>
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
                <SheetContent side="left" className="w-full max-w-sm p-0 bg-transparent border-0">
                  <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                  <div className="relative flex h-full w-full">
                    {/* Glassmorphism Background */}
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-r-2xl shadow-2xl"></div>

                    {/* Content Container */}
                    <div className="relative flex h-full w-full">
                      {/* Brand Zone */}
                      <div className="w-[35%] flex-shrink-0 bg-dark-navy/95 rounded-l-2xl flex flex-col items-center justify-between p-4 text-white overflow-hidden">
                        <div className="flex flex-col items-center text-center">
                          <SheetClose asChild>
                            <Link href="/">
                              <Image
                                src="https://i.ibb.co/VYXPZ921/Untitled-design.png"
                                alt="AFCO Logo"
                                width={100}
                                height={100}
                              />
                            </Link>
                          </SheetClose>
                          <p className="mt-2 text-xs font-light tracking-wider opacity-80">Advice That Matters</p>
                        </div>
                        <Image
                          src="https://i.ibb.co/VYXPZ921/Untitled-design.png"
                          alt=""
                          width={192}
                          height={192}
                          className="absolute bottom-1/4 left-0 h-48 w-48 opacity-5 -translate-x-1/4"
                          aria-hidden="true"
                        />
                        <div className="text-center text-xs text-gray-400">
                            <p>&copy; {new Date().getFullYear()} AFCO LLP</p>
                        </div>
                      </div>

                      {/* Nav Zone */}
                      <div className="flex-grow flex flex-col p-6">
                        <div className="flex justify-end mb-8">
                            <SheetClose asChild>
                                <Button variant="ghost" size="icon" className="group/close h-10 w-10 rounded-full hover:bg-black/10">
                                    <X className="h-6 w-6 text-foreground transition-transform duration-300 group-hover/close:rotate-180" />
                                    <span className="sr-only">Close</span>
                                </Button>
                            </SheetClose>
                        </div>

                        <nav className="flex-grow">
                          <ul className="flex flex-col space-y-2">
                            {navLinks.map((link, index) => (
                              <li key={link.label} className="opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${100 + index * 50}ms` }}>
                                <SheetClose asChild>
                                   <Link href={link.href} className="flex items-center gap-4 p-3 rounded-lg text-lg font-medium text-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary hover:pl-5">
                                    <link.icon className="h-5 w-5" />
                                    <span>{link.label}</span>
                                  </Link>
                                </SheetClose>
                              </li>
                            ))}
                          </ul>
                        </nav>

                        <div className="mt-auto flex flex-col gap-4">
                            <div className="opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${100 + navLinks.length * 50}ms` }}>
                                <SheetClose asChild>
                                    <Link href="#contact">
                                        <Button className="btn-pulse-rounded w-full h-14 bg-primary text-primary-foreground font-bold text-lg rounded-xl shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:bg-primary hover:shadow-[0_0_20px_5px_hsl(var(--primary)/0.5)] relative">
                                            <span>Book A Consultation</span>
                                            <span className="absolute top-2 right-3 text-xs bg-white/20 px-2 py-0.5 rounded-full">✅ Available</span>
                                        </Button>
                                    </Link>
                                </SheetClose>
                            </div>

                            <div className="pt-4 border-t border-gray-200 opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${150 + navLinks.length * 50}ms` }}>
                                <div className="flex justify-center items-center gap-4 mb-3">
                                  {socialLinks.map((link) => (
                                      <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary transition-colors">
                                        <link.icon />
                                        <span className="sr-only">{link.label}</span>
                                      </a>
                                  ))}
                                </div>
                                <div className="text-center">
                                    <a href="mailto:info@afcollp.com" className="block text-sm text-gray-600 hover:text-primary">info@afcollp.com</a>
                                    <a href="tel:+92516124100" className="block text-sm text-gray-600 hover:text-primary">+92-51-6124100</a>
                                </div>
                            </div>
                        </div>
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
