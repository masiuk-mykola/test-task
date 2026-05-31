import styles from './Loader.module.css';

interface LoaderProps {
  label?: string;
}

/** Spinner shown during async requests. */
export default function Loader({ label = 'Loading…' }: LoaderProps) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
