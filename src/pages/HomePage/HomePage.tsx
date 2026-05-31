import { useNavigate } from 'react-router-dom';
import styles from './HomePage.module.css';

/** Landing page with the hero banner and primary call to action. */
export default function HomePage() {
  const navigate = useNavigate();

  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.textGroup}>
          <h1 className={styles.title}>Campers of your dreams</h1>
          <p className={styles.subtitle}>
            You can find everything you want in our catalog
          </p>
        </div>
        <button
          type="button"
          className={styles.cta}
          onClick={() => navigate('/catalog')}
        >
          View Now
        </button>
      </div>
    </section>
  );
}
