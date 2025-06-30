'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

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
    { href: '#', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#', label: 'Team' },
    { href: '#', label: 'About' },
    { href: '#', label: 'News' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
      isScrolled ? "bg-background shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto px-6 md:px-8 lg:px-16 py-5 flex justify-between items-center">
        {/* Left Side: Logo */}
        <div>
          <Link href="/" className="cursor-pointer">
            <h2 className={cn(
              "font-headline text-2xl md:text-3xl font-bold transition-colors",
              isScrolled ? "text-foreground" : "text-white"
            )}>AFCO</h2>
            <p className={cn(
              "uppercase text-[10px] tracking-wider font-medium transition-colors",
              isScrolled ? "text-muted-foreground" : "text-gray-200"
            )}>ASIF FARID & COMPANY</p>
          </Link>
        </div>

        {/* Center/Right Side: Menu Links (hidden on small screens) */}
        <ul className="hidden lg:flex items-center space-x-8">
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

        {/* Top-Right Button (hidden on small screens) */}
        <Link href="#contact">
          <Button
            size="lg"
            variant="default"
            className={cn(
              "hidden lg:inline-flex font-bold text-sm transition-all duration-300 ease-in-out",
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
            <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
              <div className="p-6">
                <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                <div className="mb-8">
                  <SheetClose asChild>
                    <Link href="/" className="cursor-pointer">
                      <h2 className="font-headline text-2xl font-bold text-foreground">AFCO</h2>
                      <p className="text-muted-foreground uppercase text-[10px] tracking-wider font-medium">ASIF FARID & COMPANY</p>
                    </Link>
                  </SheetClose>
                </div>
                <ul className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <SheetClose asChild>
                        <Link href={link.href} className="animated-gradient-underline inline-block text-lg font-medium text-foreground transition-all duration-300 ease-in-out hover:scale-110 hover:text-primary">
                          {link.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose asChild>
                  <Link href="#contact">
                    <Button className="w-full mt-8 bg-primary text-primary-foreground font-bold py-3 px-5 rounded-md shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:bg-primary hover:shadow-[0_0_15px_5px_hsl(var(--primary)/0.4)]">
                      Book A Consultation
                    </Button>
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
