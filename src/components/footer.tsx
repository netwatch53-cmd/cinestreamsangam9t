
'use client';

import Link from 'next/link';
import Logo from './logo';
import { Button } from './ui/button';
import { Youtube, Twitter, Instagram, Facebook, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const Footer = () => {
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/movies', label: 'Movies' },
    { href: '/series', label: 'Dramas' },
    { href: '/anime', label: 'Anime' },
    { href: '/genres', label: 'Categories' },
    { href: '/profile', label: 'Profile' },
  ];

  const supportLinks = [
    { href: '#', label: 'Help Center' },
    { href: '#', label: 'FAQs' },
    { href: '#', label: 'Contact Us' },
    { href: '#', label: 'Report Issue' },
  ];

  const genreLinks = [
    { href: '/search?genre=Action', label: 'Action' },
    { href: '/search?genre=Drama', label: 'Drama' },
    { href: '/search?genre=Sci-Fi', label: 'Sci-Fi' },
    { href: '/search?genre=Romance', label: 'Romance' },
    { href: '/search?genre=Anime', label: 'Anime' },
    { href: '/search?genre=History', label: 'Documentaries' },
  ];

  const legalLinks = [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'Licensing Notice' },
  ];

  const socialLinks = [
    { href: '#', icon: Youtube, name: 'YouTube' },
    { href: '#', icon: Twitter, name: 'Twitter' },
    { href: '#', icon: Instagram, name: 'Instagram' },
    { href: '#', icon: Facebook, name: 'Facebook' },
  ];

  const renderLinkColumn = (title: string, links: { href: string; label: string }[]) => (
    <div className="footer-card">
      <h3 className="footer-title">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="footer-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderAccordion = (title: string, links: { href: string; label: string }[]) => (
    <AccordionItem value={title.toLowerCase().replace(' ', '-')}>
      <AccordionTrigger className="footer-title hover:no-underline">{title}</AccordionTrigger>
      <AccordionContent>
        <ul className="space-y-3 pt-2">
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="footer-link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </AccordionContent>
    </AccordionItem>
  );


  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="footer-card lg:col-span-2">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Your premium destination for legally licensed movies, TV dramas, anime, documentaries, and series. Experience the future of streaming.
            </p>
          </div>
          {renderLinkColumn('Quick Nav', navLinks)}
          {renderLinkColumn('Support', supportLinks)}
          {renderLinkColumn('Genres', genreLinks)}
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
            <Accordion type="multiple" className="w-full">
                <div className="footer-card mb-6">
                    <Logo />
                    <p className="mt-4 text-sm text-muted-foreground">
                    Your premium destination for legally licensed movies, TV dramas, anime, documentaries, and series. Experience the future of streaming.
                    </p>
                </div>
                {renderAccordion('Quick Nav', navLinks)}
                {renderAccordion('Support', supportLinks)}
                {renderAccordion('Genres', genreLinks)}
                {renderAccordion('Legal', legalLinks)}
            </Accordion>
        </div>

        <div className="animated-divider my-8"></div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="footer-card">
                <h3 className="footer-title">Stay Updated</h3>
                <p className="text-sm text-muted-foreground mb-4">Get the latest news on releases and platform updates.</p>
                <form className="flex w-full max-w-sm items-center space-x-2 newsletter-form">
                    <Input type="email" placeholder="Enter your email" className="newsletter-input" />
                    <Button type="submit" size="icon" className="newsletter-button">
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </div>
             <div className="footer-card flex flex-col items-center md:items-end">
                <h3 className="footer-title">Follow Us</h3>
                <div className="flex items-center gap-4 mt-4">
                    {socialLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="social-icon-link">
                            <link.icon className="h-6 w-6" />
                        </Link>
                    ))}
                </div>
            </div>
        </div>

      </div>
      <div className="footer-copyright-bar">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CineStream. All rights reserved. All content provided legally.
            </p>
            <div className="hidden md:flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {legalLinks.map(link => (
                <Link key={link.label} href={link.href} className="text-xs text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                </Link>
              ))}
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
