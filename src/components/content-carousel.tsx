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
      <h2 className="text-2xl font-bold font-headline mb-4">{title}</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {content.map((item) => (
            <CarouselItem
              key={item.contentId}
              className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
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
