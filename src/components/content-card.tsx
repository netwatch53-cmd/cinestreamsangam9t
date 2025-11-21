'use client';

import { Content } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle, Star, Info } from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import React from 'react';

const ContentCard = ({ content }: { content: Content }) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;

    const rotateX = (y - 0.5) * -15; // Invert y-axis for natural feel
    const rotateY = (x - 0.5) * 15;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  };


  return (
    <Link href={`/content/${content.contentId}`} className="group relative block rounded-lg" style={{ perspective: '1000px' }}>
      <div 
        ref={cardRef}
        className="relative aspect-[2/3] w-full rounded-lg overflow-hidden transition-transform duration-300 ease-out will-change-transform"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Image
          src={content.thumbnailUrl}
          alt={content.title}
          fill
          className="object-cover"
          data-ai-hint={content.thumbnailHint}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Static content that is part of the card but not the hover effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className={cn(
            "absolute inset-0 rounded-lg ring-2 ring-transparent transition-all duration-300",
            "group-hover:ring-primary group-hover:shadow-lg group-hover:shadow-primary/50"
        )}/>
        <div className="absolute bottom-0 left-0 right-0 p-3 transition-opacity duration-300 group-hover:opacity-0">
            <div className="flex items-center gap-2">
                <Badge variant="destructive" className="bg-primary/80 backdrop-blur-sm">
                    <Star className="h-3 w-3 mr-1" /> {content.rating}
                </Badge>
                <Badge variant="secondary" className="capitalize bg-secondary/80 backdrop-blur-sm">{content.type}</Badge>
            </div>
            <h3 className="mt-2 text-base font-bold text-white font-headline truncate">
                {content.title}
            </h3>
        </div>

        {/* Hover content */}
        <div className="absolute inset-0 p-4 bg-black/70 backdrop-blur-sm flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
            <h3 className="text-lg font-bold text-white font-headline">{content.title}</h3>
            <div className="flex items-center gap-2 my-2">
                 <Badge variant="destructive">
                    <Star className="h-3 w-3 mr-1" /> {content.rating}
                </Badge>
                 <Badge variant="secondary" className="capitalize">{content.type}</Badge>
            </div>
            <p className="text-xs text-foreground/70 line-clamp-3 mb-3">{content.description}</p>
            <div className="flex items-center text-sm font-semibold text-primary">
                <Info className="h-4 w-4 mr-2" /> More Info
            </div>
        </div>

         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <PlayCircle className="h-16 w-16 text-white/80" />
        </div>

      </div>
    </Link>
  );
};

export default ContentCard;
