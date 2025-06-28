import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const Navbar = () => {
  const navLinks = [
    { href: '#', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#', label: 'Team' },
    { href: '#', label: 'About' },
    { href: '#', label: 'News' },
    { href: '#', label: 'Contact' },
  ];

  return (
    <nav className="bg-background shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 md:px-8 lg:px-16 py-5 flex justify-between items-center">
        {/* Left Side: Logo */}
        <div>
          <Link href="/" className="cursor-pointer">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-foreground">AFCO</h2>
            <p className="text-muted-foreground uppercase text-[10px] tracking-wider font-medium">ASIF FARID & COMPANY</p>
          </Link>
        </div>

        {/* Center/Right Side: Menu Links (hidden on small screens) */}
        <ul className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-[#2E2E2E] text-base font-bold hover:text-primary transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Top-Right Button (hidden on small screens) */}
        <Button size="lg" className="hidden lg:inline-flex bg-primary text-primary-foreground font-bold text-sm py-2.5 px-4 rounded-md hover:bg-primary/90">
          Get Free Quote
        </Button>
        
        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
              <div className="p-6">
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
                        <Link href={link.href} className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                          {link.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose asChild>
                  <Button className="w-full mt-8 bg-primary text-primary-foreground font-bold py-3 px-5 rounded-md shadow-lg hover:bg-primary/90">
                    Get Free Quote
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
