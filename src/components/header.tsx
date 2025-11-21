
'use client';

import Link from 'next/link';
import {
  Clapperboard,
  Film,
  Flame,
  Home,
  LayoutGrid,
  Menu,
  Search,
  Sparkles,
  Tv,
  User,
} from 'lucide-react';
import Logo from './logo';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from './ui/input';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/movies', label: 'Movies', icon: Film },
  { href: '/series', label: 'Series', icon: Tv },
  { href: '/anime', label: 'Anime', icon: Clapperboard },
  { href: '/genres', label: 'Genres', icon: LayoutGrid },
  { href: '/search?trending=true', label: 'Trending', icon: Flame },
  { href: '/search?new=true', label: 'New Releases', icon: Sparkles },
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
          'transition-colors duration-300 relative',
          'hover:text-primary',
          isActive ? 'text-primary font-semibold' : 'text-white/80',
          isMobile
            ? 'flex items-center gap-4 text-lg'
            : 'text-sm font-medium after:content-[""] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full',
          isActive && 'after:w-full'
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
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl header-glow">
      <div className="container flex h-16 items-center mx-auto">
        <div className="flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-2">
                <Logo />
            </Link>
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium navbar-glow">
                {navLinks.map((link) => (
                <NavLink key={link.href} {...link} />
                ))}
            </nav>
        </div>


        {/* Mobile Header */}
        <div className="lg:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background/90 backdrop-blur-xl border-r-white/10">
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

        <div className="hidden lg:flex flex-1 items-center justify-end space-x-4">
          <div className="relative w-full max-w-xs">
            <Input 
              type="search" 
              placeholder="Search..."
              className="bg-secondary border-none h-9 pl-10 focus:ring-primary focus:ring-2"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
          </div>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/profile">
                <User className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="sm">
                <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
