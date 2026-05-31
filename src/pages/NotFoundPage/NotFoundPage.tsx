import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

/** Fallback page for unknown routes. */
export default function NotFoundPage() {
  return (
    <section className={styles.wrapper}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.text}>This page could not be found.</p>
      <Link to="/" className={styles.link}>
        Go to Home
      </Link>
    </section>
  );
}
