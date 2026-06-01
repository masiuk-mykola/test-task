import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import styles from './Header.module.css';
import logoUrl from '@/assets/images/travel-trucks.svg';

function navLinkClass({ isActive }: { isActive: boolean }) {
  return clsx(styles.link, isActive && styles.active);
}

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          <img src={logoUrl} alt="TravelTrucks" />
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
