import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5, size = 16 }) => {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rating: ${rating} out of ${maxRating} stars`}>
      {Array.from({ length: maxRating }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;
        const isPartiallyFilled = starValue === Math.ceil(rating) && rating % 1 !== 0;
        
        return (
          <Star
            key={index}
            size={size}
            className={
              isFilled
                ? 'text-yellow-400 fill-yellow-400'
                : isPartiallyFilled
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300 dark:text-gray-600'
            }
          />
        );
      })}
    </div>
  );
};