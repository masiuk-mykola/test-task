import clsx from 'clsx';
import type { Review } from '../../types/camper';
import styles from './Reviews.module.css';

interface ReviewsProps {
  reviews: Review[];
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className={styles.stars} aria-label={`Rating: ${rating} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={clsx(styles.star, i < rating && styles.starFilled)}
        >
          ★
        </span>
      ))}
    </div>
  );
}

/** User reviews list with a 5-star rating per review. */
export default function Reviews({ reviews }: ReviewsProps) {
  if (reviews.length === 0) {
    return <p className={styles.empty}>No reviews yet.</p>;
  }

  return (
    <ul className={styles.list}>
      {reviews.map((review, index) => (
        <li key={`${review.reviewer_name}-${index}`} className={styles.item}>
          <div className={styles.head}>
            <span className={styles.avatar} aria-hidden="true">
              {review.reviewer_name.charAt(0)}
            </span>
            <div>
              <p className={styles.name}>{review.reviewer_name}</p>
              <Stars rating={review.reviewer_rating} />
            </div>
          </div>
          <p className={styles.comment}>{review.comment}</p>
        </li>
      ))}
    </ul>
  );
}
