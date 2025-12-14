'use client';

import { useState } from 'react';
import './Stars.css';
import { StarIcon } from '../icons';

interface StarsProps {
  rating?: number;
  onChange?: (rating: number) => void;
  label?: string;
  className?: string;
}

export default function Stars({
  rating = 0,
  onChange,
  label = 'How was your experience?',
  className = '',
}: StarsProps) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className={`stars-container ${className}`}>
      {label && <p className="stars-label">{label}</p>}
      <div className="stars-row">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            className={`stars-star ${
              star <= (hoverRating || rating)
                ? 'stars-star-filled'
                : 'stars-star-empty'
            }`}
            filled={star <= (hoverRating || rating)}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
          />
        ))}
      </div>
    </div>
  );
}
