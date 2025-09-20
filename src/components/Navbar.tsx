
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
  Users,
  Info,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
  FileText,
  ChevronDown,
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
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" className="h-5 w-5">
      <title>TikTok</title>
      <path d="M232 64.006a72.08 72.08 0 0 1-47.3-17.7A71.52 71.52 0 0 1 160 6.006a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v144a24 24 0 1 1-24-24 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8 72 72 0 1 0 72 72v-70.1a103.7 103.7 0 0 0 40 10.1 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8Z"/>
    </svg>
);
const XSocialIcon = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-5 w-5">
        <title>X</title>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/>
    </svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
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
                                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", openServiceMenu && "rotate-180")} />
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
                <SheetContent side="left" className="w-full max-w-sm p-0 bg-transparent border-0">
                  <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                  <div className="relative flex h-full w-full">
                    {/* Glassmorphism Background */}
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-r-2xl shadow-2xl"></div>

                    {/* Content Container */}
                    <div className="relative flex h-full w-full">
                      {/* Brand Zone */}
                      <div className="w-24 flex-shrink-0 bg-gradient-to-b from-lime-green to-teal-green rounded-l-2xl flex flex-col items-center justify-between p-4 text-white overflow-hidden">
                        <div className="flex flex-col items-center text-center opacity-0 animate-logo-pop-in" style={{ animationDelay: '100ms' }}>
                          <SheetClose asChild>
                            <Link href="/">
                              <Image
                                src="https://i.ibb.co/VYXPZ921/Untitled-design.png"
                                alt="AFCO Logo"
                                width={80}
                                height={80}
                              />
                            </Link>
                          </SheetClose>
                        </div>
                        <div className="text-center text-xs text-gray-400">
                            <p>&copy; {new Date().getFullYear()} AFCO LLP</p>
                        </div>
                      </div>

                      {/* Nav Zone */}
                      <div className="flex-grow flex flex-col p-4 sm:p-6 overflow-y-auto">
                        <div className="flex justify-end mb-4 sm:mb-8">
                            <SheetClose asChild>
                                <Button variant="ghost" size="icon" className="group/close h-10 w-10 rounded-full hover:bg-black/10">
                                    <XIcon />
                                    <span className="sr-only">Close</span>
                                </Button>
                            </SheetClose>
                        </div>

                        <nav className="flex-grow">
                          <ul className="flex flex-col space-y-1">
                            {navLinks.map((link, index) => (
                              <li key={link.label} className="opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${200 + index * 50}ms` }}>
                                {link.label === 'Services' ? (
                                  <Accordion type="single" collapsible className="w-full">
                                    <AccordionItem value="services" className="border-b-0">
                                      <div className="flex w-full items-center justify-between rounded-lg hover:bg-primary/10 group">
                                        <SheetClose asChild>
                                          <Link
                                            href={link.href}
                                            className="flex flex-1 items-center gap-3 p-2 sm:p-3 text-base sm:text-lg font-medium text-foreground group-hover:text-primary"
                                          >
                                            <link.icon className="h-5 w-5" />
                                            <span>{link.label}</span>
                                          </Link>
                                        </SheetClose>
                                        <AccordionTrigger className="flex-none p-2 rounded-lg hover:bg-accent/10 hover:no-underline [&_svg]:h-5 [&_svg]:w-5" />
                                      </div>
                                      <AccordionContent className="pt-2">
                                        <ul className="flex flex-col space-y-1 pl-11">
                                          {servicesData.map(service => (
                                            <li key={service.id}>
                                              <SheetClose asChild>
                                                <Link href={`/services/${service.id}`} className="block rounded-md p-2 text-sm text-foreground hover:bg-primary/10 hover:text-primary">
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
                                    <Link href={link.href} className="flex items-center gap-3 p-2 sm:p-3 rounded-lg text-base sm:text-lg font-medium text-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary hover:pl-5">
                                      <link.icon className="h-5 w-5" />
                                      <span>{link.label}</span>
                                    </Link>
                                  </SheetClose>
                                )}
                              </li>
                            ))}
                          </ul>
                        </nav>

                        <div className="mt-auto flex flex-col gap-4">
                            <div className="opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${200 + navLinks.length * 50}ms` }}>
                                <SheetClose asChild>
                                    <Link href="/contact">
                                        <Button className="btn-pulse-rounded w-full h-auto py-3 leading-tight whitespace-normal text-center bg-primary text-primary-foreground font-bold text-base sm:text-lg rounded-xl shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:bg-primary hover:shadow-[0_0_20px_5px_hsl(var(--primary)/0.5)] relative">
                                            <span>Book A Consultation</span>
                                        </Button>
                                    </Link>
                                </SheetClose>
                            </div>

                            <div className="pt-4 border-t border-gray-200 opacity-0 animate-drawer-item-slide-in" style={{ animationDelay: `${250 + navLinks.length * 50}ms` }}>
                                <div className="flex justify-center items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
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
