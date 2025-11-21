import { Content } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import ContentCard from './content-card';

interface ContentCarouselProps {
  title: string;
  content: Content[];
}

const ContentCarousel = ({ title, content }: ContentCarouselProps) => {
  if (!content || content.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-bold font-headline mb-6">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: content.length > 5, // Only loop if there are enough items
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 md:-ml-6">
          {content.map((item) => (
            <CarouselItem
              key={item.contentId}
              className="pl-4 md:pl-6 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
            >
              <ContentCard content={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </section>
  );
};

export default ContentCarousel;
