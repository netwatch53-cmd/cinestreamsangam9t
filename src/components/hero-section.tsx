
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
import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  content: Content[];
}

const HeroSection = ({ content }: HeroSectionProps) => {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);


  if (!content || content.length === 0) {
    return null;
  }

  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full overflow-hidden">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{
          loop: true,
        }}
        className="h-full w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="h-full">
          {content.map((item, index) => (
            <CarouselItem key={item.contentId} className="h-full group">
              <div className="relative h-full w-full">
                <Image
                  src={item.bannerUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={item.bannerHint}
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-black/30 to-transparent" />
                
                <div className={cn(
                  "absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl text-white transition-all duration-700 ease-out",
                  current === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}>
                  <h1 className="text-4xl md:text-6xl font-bold font-headline drop-shadow-lg animate-slide-in-bottom animation-delay-300">
                    {item.title}
                  </h1>
                  <p className="mt-4 text-sm md:text-base text-foreground/80 line-clamp-3 animate-slide-in-bottom animation-delay-500">
                    {item.description}
                  </p>
                  <div className="mt-6 flex items-center gap-4 animate-slide-in-bottom animation-delay-700">
                    <Button size="lg" asChild className="group/button">
                      <Link href={`/content/${item.contentId}`}>
                        <PlayCircle className="mr-2 h-5 w-5 transition-transform duration-300 group-hover/button:scale-110" />
                        Watch Now
                      </Link>
                    </Button>
                    <Button size="lg" variant="secondary" asChild className="group/button">
                       <Link href={`/content/${item.contentId}`}>
                        <Info className="mr-2 h-5 w-5 transition-transform duration-300 group-hover/button:scale-110" />
                        More Info
                       </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-8 right-8 hidden md:flex gap-2">
            <CarouselPrevious className="static translate-x-0 translate-y-0 bg-white/10 hover:bg-white/20 border-white/20 text-white" />
            <CarouselNext className="static translate-x-0 translate-y-0 bg-white/10 hover:bg-white/20 border-white/20 text-white" />
        </div>
      </Carousel>
    </div>
  );
};

export default HeroSection;
