import { notFound } from 'next/navigation';
import Image from 'next/image';
import { content, reviews as allReviews } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlayCircle, PlusCircle, Star } from 'lucide-react';
import ContentCarousel from '@/components/content-carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import StarRating from '@/components/star-rating';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return content.map((item) => ({
    id: item.contentId,
  }));
}

export default function ContentDetailPage({ params }: { params: { id: string } }) {
  const item = content.find((c) => c.contentId === params.id);
  const reviews = allReviews[params.id] || [];

  if (!item) {
    notFound();
  }
  
  const recommendedContent = content.filter(
    (c) => c.genre.some(g => item.genre.includes(g)) && c.contentId !== item.contentId
  ).slice(0, 10);

  return (
    <div>
      {/* Hero */}
      <div className="relative h-[50vh] md:h-[70vh] w-full">
        <Image
          src={item.bannerUrl || item.thumbnailUrl}
          alt={item.title}
          fill
          className="object-cover"
          data-ai-hint={item.bannerHint || item.thumbnailHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-24 md:-mt-32 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end gap-6">
          <div className="w-32 h-48 md:w-48 md:h-72 shrink-0 rounded-lg overflow-hidden shadow-2xl">
            <Image
              src={item.thumbnailUrl}
              alt={item.title}
              width={200}
              height={300}
              className="object-cover w-full h-full"
              data-ai-hint={item.thumbnailHint}
            />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-bold font-headline">{item.title}</h1>
            <div className="flex items-center gap-4 mt-2 text-muted-foreground text-sm">
              <span>{item.releaseYear}</span>
              <span className="capitalize">{item.type}</span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-primary" />
                <span>{item.rating}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <Button size="lg">
            <PlayCircle className="mr-2 h-5 w-5" />
            Play Trailer
          </Button>
          <Button size="lg" variant="secondary">
            <PlusCircle className="mr-2 h-5 w-5" />
            Add to Watchlist
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <p className="text-foreground/80">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {item.genre.map((g) => (
                        <Badge key={g} variant="secondary">{g}</Badge>
                    ))}
                </div>

                {/* Reviews Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold font-headline mb-4">Reviews</h2>
                    <div className="space-y-6">
                        {reviews.length > 0 ? (
                            reviews.map(review => (
                                <div key={review.reviewId} className="flex gap-4">
                                    <Avatar>
                                        <AvatarImage src={review.avatar} />
                                        <AvatarFallback>{review.username.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold">{review.username}</p>
                                            <p className="text-xs text-muted-foreground">{review.timestamp}</p>
                                        </div>
                                        <StarRating rating={review.rating} starSize={4} className="my-1"/>
                                        <p className="text-sm text-foreground/80">{review.comment}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-muted-foreground">No reviews yet.</p>
                        )}
                    </div>
                </div>
            </div>
            <div>
                <h3 className="text-lg font-semibold font-headline mb-2">Cast</h3>
                <ul className="text-foreground/80 text-sm space-y-1">
                    {item.cast.map(actor => <li key={actor}>{actor}</li>)}
                </ul>
            </div>
        </div>
        
        <Separator className="my-12" />

        <ContentCarousel title="You Might Also Like" content={recommendedContent} />
      </div>
    </div>
  );
}
