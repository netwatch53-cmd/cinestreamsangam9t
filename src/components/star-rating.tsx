import { getStarRating } from '@/lib/utils';
import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number | string;
  className?: string;
  starSize?: number;
}

const StarRating = ({ rating, className, starSize = 4 }: StarRatingProps) => {
  const stars = getStarRating(rating);

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {stars.map((type, index) => {
        if (type === 'full') {
          return <Star key={index} className={cn(`h-${starSize} w-${starSize} text-primary fill-primary`)} />;
        }
        if (type === 'half') {
          return <StarHalf key={index} className={cn(`h-${starSize} w-${starSize} text-primary fill-primary`)} />;
        }
        return <Star key={index} className={cn(`h-${starSize} w-${starSize} text-muted-foreground/50`)} />;
      })}
    </div>
  );
};

export default StarRating;
