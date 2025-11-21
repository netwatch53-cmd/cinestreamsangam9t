'use client';

import { Content } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { Button } from './ui/button';
import { PlayCircle, Info } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface HeroSectionProps {
  content: Content[];
}

const HeroSection = ({ content }: HeroSectionProps) => {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  if (!content || content.length === 0) {
    return null;
  }

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full">
      <Carousel
        plugins={[plugin.current]}
        opts={{
          loop: true,
        }}
        className="h-full w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="h-full">
          {content.map((item) => (
            <CarouselItem key={item.contentId} className="h-full">
              <div className="relative h-full w-full">
                <Image
                  src={item.bannerUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                  data-ai-hint={item.bannerHint}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl text-white">
                  <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg">
                    {item.title}
                  </h1>
                  <p className="mt-4 text-sm md:text-base text-foreground/80 line-clamp-3">
                    {item.description}
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <Button size="lg" asChild>
                      <Link href={`/content/${item.contentId}`}>
                        <PlayCircle className="mr-2 h-5 w-5" />
                        Watch Now
                      </Link>
                    </Button>
                    <Button size="lg" variant="secondary" asChild>
                       <Link href={`/content/${item.contentId}`}>
                        <Info className="mr-2 h-5 w-5" />
                        More Info
                       </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-8 right-8">
            <CarouselPrevious className="static translate-x-0 translate-y-0" />
            <CarouselNext className="static translate-x-0 translate-y-0 ml-2" />
        </div>
      </Carousel>
    </div>
  );
};

export default HeroSection;
