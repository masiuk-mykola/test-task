import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  selectCampers,
  selectError,
  selectHasMore,
  selectIsLoading,
  selectPage,
} from '../../redux/campers/selectors';
import { fetchCampers } from '../../redux/campers/operations';
import Filters from '../../components/Filters/Filters';
import CamperCard from '../../components/CamperCard/CamperCard';
import Loader from '../../components/Loader/Loader';
import styles from './CatalogPage.module.css';

/** Catalog: filter sidebar + paginated, filterable list of campers. */
export default function CatalogPage() {
  const dispatch = useAppDispatch();
  const campers = useAppSelector(selectCampers);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const hasMore = useAppSelector(selectHasMore);
  const page = useAppSelector(selectPage);

  // Initial load (only when the list is empty, e.g. first visit).
  useEffect(() => {
    if (campers.length === 0) {
      dispatch(fetchCampers(1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  const handleLoadMore = () => {
    dispatch(fetchCampers(page + 1));
  };

  return (
    <div className={styles.page}>
      <Filters />

      <section className={styles.results}>
        {error && <p className={styles.error}>{error}</p>}

        {campers.length > 0 && (
          <ul className={styles.list}>
            {campers.map((camper) => (
              <li key={camper.id}>
                <CamperCard camper={camper} />
              </li>
            ))}
          </ul>
        )}

        {isLoading && <Loader />}

        {!isLoading && !error && campers.length === 0 && (
          <p className={styles.empty}>
            No campers match your filters. Try adjusting them.
          </p>
        )}

        {hasMore && !isLoading && (
          <button
            type="button"
            className={styles.loadMore}
            onClick={handleLoadMore}
          >
            Load more
          </button>
        )}
      </section>
    </div>
  );
}
