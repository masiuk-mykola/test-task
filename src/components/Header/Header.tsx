import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import styles from './Header.module.css';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  clsx(styles.link, isActive && styles.active);

/** Top navigation bar with the TravelTrucks logo and primary links. */
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          Travel<span className={styles.logoAccent}>Trucks</span>
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass}>
            Catalog
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
