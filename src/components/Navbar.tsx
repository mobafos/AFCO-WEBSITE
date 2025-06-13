import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const navLinks = [
    { href: '#', label: 'Home' },
    { href: '#', label: 'Services' },
    { href: '#', label: 'Team' },
    { href: '#', label: 'About' },
    { href: '#', label: 'News' },
    { href: '#', label: 'Contact' },
  ];

  return (
    <nav className="bg-background shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-8 lg:px-16 py-4 flex justify-between items-center">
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
              <Link href={link.href} className="text-[#2E2E2E] text-sm hover:text-primary transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Top-Right Button (hidden on small screens) */}
        <Button className="hidden lg:inline-flex bg-primary text-primary-foreground font-bold text-sm py-2.5 px-4 rounded-md hover:bg-primary/90">
          Get Free Quote
        </Button>
        
        {/* Mobile Menu Button (placeholder, actual menu would need more setup) */}
        <div className="lg:hidden">
          <Button variant="ghost" size="icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
