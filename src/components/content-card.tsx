import { Content } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { PlayCircle, Star } from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

const ContentCard = ({ content }: { content: Content }) => {
  return (
    <Link href={`/content/${content.contentId}`} className="group relative block overflow-hidden rounded-lg">
      <div className="relative aspect-[2/3] w-full transition-transform duration-300 ease-in-out group-hover:scale-105">
        <Image
          src={content.thumbnailUrl}
          alt={content.title}
          fill
          className="object-cover"
          data-ai-hint={content.thumbnailHint}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <PlayCircle className="h-16 w-16 text-white/80" />
        </div>
        <div className={cn(
            "absolute inset-0 rounded-lg ring-2 ring-transparent transition-all duration-300",
            "group-hover:ring-primary group-hover:shadow-lg group-hover:shadow-primary/50"
        )}/>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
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
    </Link>
  );
};

export default ContentCard;
