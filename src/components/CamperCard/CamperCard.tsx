import clsx from 'clsx';
import type { Camper } from '@/types/camper';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { toggleFavorite } from '@/redux/favorites/slice';
import { selectIsFavorite } from '@/redux/favorites/selectors';
import { formatPrice } from '@/utils/formatPrice';
import { getSummaryFeatures } from '@/utils/features';
import FeatureBadges from '@/components/FeatureBadges/FeatureBadges';
import styles from './CamperCard.module.css';
import MapIcon from '@/assets/icons/map.svg?react';

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(camper.id));

  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={camper.gallery[0]?.thumb}
        alt={camper.name}
        width={292}
        height={320}
        loading="lazy"
      />

      <div className={styles.body}>
        <div className={styles.headRow}>
          <h2 className={styles.name}>{camper.name}</h2>
          <div className={styles.priceRow}>
            <span className={styles.price}>€{formatPrice(camper.price)}</span>
            <button
              type="button"
              className={clsx(styles.favBtn, isFavorite && styles.favActive)}
              aria-pressed={isFavorite}
              aria-label={
                isFavorite ? 'Remove from favorites' : 'Add to favorites'
              }
              onClick={() => dispatch(toggleFavorite(camper.id))}
            >
              ♥
            </button>
          </div>
        </div>

        <div className={styles.meta}>
          <span className={styles.rating}>
            <span className={styles.star}>★</span> {camper.rating} (
            {camper.reviews.length} Reviews)
          </span>

          <span className={styles.location}>
            <MapIcon className={styles.pin} aria-hidden="true" />
            {camper.location}
          </span>
        </div>

        <p className={styles.description}>{camper.description}</p>

        <FeatureBadges features={getSummaryFeatures(camper)} withIcons />

        <a
          className={styles.showMore}
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Show more
        </a>
      </div>
    </article>
  );
}
