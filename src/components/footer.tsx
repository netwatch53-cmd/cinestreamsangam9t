import Link from 'next/link';
import Logo from './logo';
import { Button } from './ui/button';
import { Github, Twitter, Youtube } from 'lucide-react';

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
    { href: '#', icon: Twitter },
    { href: '#', icon: Github },
    { href: '#', icon: Youtube },
  ];

  return (
    <footer className="border-t border-border/40 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
              Your premium destination for legally licensed movies, TV dramas, anime, and series.
            </p>
          </div>
          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-lg font-semibold">Explore</h3>
              {navLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline text-lg font-semibold">Legal</h3>
              {legalLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} CineStream. All Rights Reserved.</p>
            <div className="flex gap-2">
                {socialLinks.map((link, i) => (
                    <Button key={i} variant="ghost" size="icon" asChild>
                        <Link href={link.href}>
                            <link.icon className="h-5 w-5 text-muted-foreground" />
                        </Link>
                    </Button>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
