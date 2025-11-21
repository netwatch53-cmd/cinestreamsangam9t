import Link from 'next/link';
import Logo from './logo';
import { Button } from './ui/button';
import { Github, Twitter, Youtube } from 'lucide-react';
import { Separator } from './ui/separator';

const Footer = () => {
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/movies', label: 'Movies' },
    { href: '/series', label: 'Series' },
    { href: '/anime', label: 'Anime' },
    { href: '/genres', label: 'Genres' },
  ];

  const legalLinks = [
    { href: '#', label: 'Terms of Use' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Cookie Policy' },
  ];
  
  const socialLinks = [
    { href: '#', icon: Twitter, name: 'Twitter' },
    { href: '#', icon: Github, name: 'GitHub' },
    { href: '#', icon: Youtube, name: 'YouTube' },
  ];

  return (
    <footer className="border-t border-border/40 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
           <div className="flex items-center justify-center gap-6">
             <Logo />
           </div>
           <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                </Link>
              ))}
           </nav>
           <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                  <Button key={link.name} variant="ghost" size="icon" asChild>
                      <Link href={link.href} aria-label={link.name}>
                          <link.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                      </Link>
                  </Button>
              ))}
           </div>
        </div>
        
        <Separator className="bg-border/40" />

        <div className="mt-8 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} CineStream. All Rights Reserved.</p>
             <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {legalLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-xs text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                </Link>
              ))}
           </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
