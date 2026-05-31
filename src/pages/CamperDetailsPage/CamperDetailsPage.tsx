import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  selectCurrentCamper,
  selectCurrentError,
  selectIsLoadingCurrent,
} from '../../redux/campers/selectors';
import { fetchCamperById } from '../../redux/campers/operations';
import { formatPrice } from '../../utils/formatPrice';
import {
  DETAIL_KEYS,
  DETAIL_LABELS,
  formatForm,
  getActiveFeatures,
} from '../../utils/features';
import FeatureBadges from '../../components/FeatureBadges/FeatureBadges';
import Reviews from '../../components/Reviews/Reviews';
import BookingForm from '../../components/BookingForm/BookingForm';
import Loader from '../../components/Loader/Loader';
import styles from './CamperDetailsPage.module.css';

/** Camper details: gallery, summary, features, reviews and a booking form. */
export default function CamperDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const camper = useAppSelector(selectCurrentCamper);
  const isLoading = useAppSelector(selectIsLoadingCurrent);
  const error = useAppSelector(selectCurrentError);

  useEffect(() => {
    if (id) {
      dispatch(fetchCamperById(id));
    }
  }, [dispatch, id]);

  if (isLoading) return <Loader />;
  if (error) {
    return (
      <div className={styles.page}>
        <p className={styles.error}>{error}</p>
        <Link to="/catalog" className={styles.back}>
          ← Back to catalog
        </Link>
      </div>
    );
  }
  if (!camper) return null;

  return (
    <div className={styles.page}>
      <section className={styles.overview}>
        <div className={styles.gallery}>
          {camper.gallery[0] && (
            <img
              className={styles.featured}
              src={camper.gallery[0].original}
              alt={`${camper.name} — main photo`}
            />
          )}
          {camper.gallery.length > 1 && (
            <ul className={styles.thumbs}>
              {camper.gallery.map((img, index) => (
                <li key={index} className={styles.thumbItem}>
                  <img
                    className={styles.thumb}
                    src={img.thumb}
                    alt={`${camper.name} — photo ${index + 1}`}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.summaryCol}>
          <div className={styles.card}>
            <h1 className={styles.name}>{camper.name}</h1>
            <div className={styles.meta}>
              <span className={styles.rating}>
                <span className={styles.star}>★</span> {camper.rating} (
                {camper.reviews.length} Reviews)
              </span>
              <span className={styles.location}>{camper.location}</span>
            </div>
            <p className={styles.price}>€{formatPrice(camper.price)}</p>
            <p className={styles.description}>{camper.description}</p>
          </div>

          <div className={styles.card}>
            <h2 className={styles.blockTitle}>Vehicle details</h2>
            <FeatureBadges features={getActiveFeatures(camper)} />
            <hr className={styles.divider} />
            <dl className={styles.details}>
              {DETAIL_KEYS.map((key) => (
                <div key={key} className={styles.detailRow}>
                  <dt className={styles.detailKey}>{DETAIL_LABELS[key]}</dt>
                  <dd className={styles.detailValue}>
                    {key === 'form' ? formatForm(camper.form) : camper[key]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.bottom}>
        <h2 className={styles.reviewsTitle}>Reviews</h2>
        <div className={styles.bottomGrid}>
          <Reviews reviews={camper.reviews} />
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
