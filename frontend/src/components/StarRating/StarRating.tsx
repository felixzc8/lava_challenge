'use client'

import styles from './StarRating.module.css'

interface StarRatingProps {
  rating: number
  reviewCount: number
}

export default function StarRating({ rating, reviewCount }: StarRatingProps) {
  return (
    <div className={styles.container}>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <img
            key={star}
            src={star <= rating ? '/icons/star-filled.svg' : '/icons/star-empty.svg'}
            alt={star <= rating ? 'filled star' : 'empty star'}
            className={styles.star}
          />
        ))}
      </div>
      <span className={styles.count}>({reviewCount})</span>
    </div>
  )
}
