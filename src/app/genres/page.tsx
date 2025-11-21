import Link from 'next/link';
import Image from 'next/image';
import { genres } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function GenresPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold font-headline mb-8">Genres</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {genres.map((genre) => (
          <Link
            key={genre.id}
            href={`/search?genre=${encodeURIComponent(genre.name)}`}
            className="group relative aspect-video overflow-hidden rounded-lg block"
          >
            <Image
              src={genre.image}
              alt={genre.name}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
              data-ai-hint={genre.imageHint}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
             <div className={cn(
                "absolute inset-0 rounded-lg ring-2 ring-transparent transition-all duration-300",
                "group-hover:ring-ring"
            )}/>
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-2xl font-bold font-headline text-white drop-shadow-lg">
                {genre.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
