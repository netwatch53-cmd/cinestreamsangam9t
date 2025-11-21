'use client';

import Link from 'next/link';
import {
  Clapperboard,
  Film,
  Home,
  LayoutGrid,
  Menu,
  Search,
  Tv,
  User,
} from 'lucide-react';
import Logo from './logo';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/movies', label: 'Movies', icon: Film },
  { href: '/series', label: 'Series', icon: Tv },
  { href: '/anime', label: 'Anime', icon: Clapperboard },
  { href: '/genres', label: 'Genres', icon: LayoutGrid },
];

const NavLink = ({
  href,
  label,
  icon: Icon,
  isMobile,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  isMobile?: boolean;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link href={href} legacyBehavior passHref>
      <a
        className={cn(
          'transition-colors duration-300 hover:text-primary',
          isActive ? 'text-primary' : 'text-foreground/80',
          isMobile
            ? 'flex items-center gap-4 text-lg'
            : 'text-sm font-medium'
        )}
      >
        {isMobile && <Icon className="h-5 w-5" />}
        <span>{label}</span>
      </a>
    </Link>
  );
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center mx-auto">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col space-y-8">
                <Link href="/" className="flex items-center">
                  <Logo />
                </Link>
                <nav className="flex flex-col space-y-6">
                  {navLinks.map((link) => (
                    <NavLink key={link.href} {...link} isMobile />
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Link href="/" className="md:hidden">
              <Logo />
            </Link>
          </div>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/search">
                <Search className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="/profile">
                <User className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="sm" className="hidden sm:flex">
                <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
